import * as acm from 'aws-cdk-lib/aws-certificatemanager';
import * as cloudfront from 'aws-cdk-lib/aws-cloudfront';
import * as origins from 'aws-cdk-lib/aws-cloudfront-origins';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as route53 from 'aws-cdk-lib/aws-route53';
import * as targets from 'aws-cdk-lib/aws-route53-targets';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import type { HostedZoneConfig } from './config';
import { contentSecurityPolicy } from './content-security-policy';
import { customResponseHeaders } from './custom-response-headers';

export interface SiteStackProps extends cdk.StackProps {
  domainName: string;
  hostedZone: HostedZoneConfig;
  certificate: acm.ICertificate;
  githubRepository: string;
  githubEnvironment: string;
}

export class SiteStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: SiteStackProps) {
    super(scope, id, props);

    // バケットは公開せず、CloudFront から OAC でだけ読み取る
    const bucket = new s3.Bucket(this, 'Bucket', {
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      encryption: s3.BucketEncryption.S3_MANAGED,
      enforceSSL: true,
      objectOwnership: s3.ObjectOwnership.BUCKET_OWNER_ENFORCED,
      // 完了しなかったマルチパートアップロードで送られた部分は、7 日で消す
      lifecycleRules: [{ abortIncompleteMultipartUploadAfter: cdk.Duration.days(7) }],
    });

    const responseHeadersPolicy = new cloudfront.ResponseHeadersPolicy(this, 'SecurityHeaders', {
      securityHeadersBehavior: {
        contentSecurityPolicy: { contentSecurityPolicy, override: true },
        contentTypeOptions: { override: true },
        frameOptions: { frameOption: cloudfront.HeadersFrameOption.DENY, override: true },
        referrerPolicy: {
          referrerPolicy: cloudfront.HeadersReferrerPolicy.STRICT_ORIGIN_WHEN_CROSS_ORIGIN,
          override: true,
        },
        strictTransportSecurity: {
          accessControlMaxAge: cdk.Duration.days(365),
          includeSubdomains: true,
          override: true,
        },
      },
      customHeadersBehavior: {
        customHeaders: Object.entries(customResponseHeaders).map(([header, value]) => ({
          header,
          value,
          override: true,
        })),
      },
      // オリジンの S3 が返す Server ヘッダーの値を、閲覧者に返さない（CloudFront は自分の Server ヘッダーを付ける）
      removeHeaders: ['Server'],
    });

    // 最小 TTL を 0 にして、デプロイ時にオブジェクトに付ける Cache-Control に従う。no-cache のファイルは、CloudFront もリクエストのたびにオリジンへ更新を確かめる
    const cachePolicy = new cloudfront.CachePolicy(this, 'CachePolicy', {
      minTtl: cdk.Duration.seconds(0),
      defaultTtl: cdk.Duration.days(1),
      maxTtl: cdk.Duration.days(365),
      enableAcceptEncodingGzip: true,
      enableAcceptEncodingBrotli: true,
    });

    const distribution = new cloudfront.Distribution(this, 'Distribution', {
      defaultBehavior: {
        origin: origins.S3BucketOrigin.withOriginAccessControl(bucket),
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        cachePolicy,
        responseHeadersPolicy,
      },
      defaultRootObject: 'index.html',
      domainNames: [props.domainName],
      certificate: props.certificate,
      minimumProtocolVersion: cloudfront.SecurityPolicyProtocol.TLS_V1_2_2025,
      httpVersion: cloudfront.HttpVersion.HTTP2_AND_3,
      priceClass: cloudfront.PriceClass.PRICE_CLASS_200,
    });

    const zone = route53.PublicHostedZone.fromHostedZoneAttributes(this, 'Zone', props.hostedZone);
    const target = route53.RecordTarget.fromAlias(new targets.CloudFrontTarget(distribution));
    new route53.ARecord(this, 'AliasRecord', { zone, recordName: props.domainName, target });
    new route53.AaaaRecord(this, 'AliasRecordIpv6', { zone, recordName: props.domainName, target });

    // GitHub Actions から長期のアクセスキーを使わずにデプロイする
    // 同じ URL の OIDC プロバイダーはアカウントに 1 つしか作れないので、CDK の外で作ったものを参照する
    const githubOidcProvider = iam.OidcProviderNative.fromOidcProviderArn(
      this,
      'GitHubOidcProvider',
      `arn:aws:iam::${this.account}:oidc-provider/token.actions.githubusercontent.com`,
    );

    const deployRole = new iam.Role(this, 'DeployRole', {
      description: `Deploy ${props.domainName} from GitHub Actions`,
      assumedBy: new iam.WebIdentityPrincipal(githubOidcProvider.oidcProviderArn, {
        StringEquals: {
          'token.actions.githubusercontent.com:aud': 'sts.amazonaws.com',
          'token.actions.githubusercontent.com:sub': `repo:${props.githubRepository}:environment:${props.githubEnvironment}`,
        },
      }),
    });

    // デプロイ用ロールには、aws s3 sync --delete と index.html の無効化に必要な権限だけを付ける
    deployRole.addToPolicy(
      new iam.PolicyStatement({
        actions: ['s3:PutObject', 's3:DeleteObject'],
        resources: [bucket.arnForObjects('*')],
      }),
    );
    deployRole.addToPolicy(
      new iam.PolicyStatement({ actions: ['s3:ListBucket'], resources: [bucket.bucketArn] }),
    );
    distribution.grantCreateInvalidation(deployRole);

    // cdk-nag の違反のうち、docs/security-review.md のリスク受容の台帳で受容したものを、違反が出たリソースにだけ承認する
    // reason は台帳の「理由」と同じにする
    cdk.Validations.of(bucket.node.defaultChild!).acknowledge({
      id: 'AwsSolutions-S1',
      reason: '公開するファイルだけを置くバケットで、中身は Git のコミットからビルドし直せる',
    });
    cdk.Validations.of(distribution.node.defaultChild!).acknowledge(
      { id: 'AwsSolutions-CFR1', reason: '誰にでも公開するサイトで、配信する地域を限る理由がない' },
      { id: 'AwsSolutions-CFR2', reason: '静的なファイルだけを配信し、オリジンへの入力がない。WAF の月額の費用に見合う効果がない' },
      { id: 'AwsSolutions-CFR3', reason: '静的な公開情報だけを配信し、利用者のデータを扱わない。CloudFront の標準のメトリクスで傾向は見られる' },
    );
    cdk.Validations.of(deployRole.node.findChild('DefaultPolicy').node.defaultChild!).acknowledge({
      id: 'AwsSolutions-IAM5[Resource::<Bucket83908E77.Arn>/*]',
      reason: 'aws s3 sync --delete と古いアセットの削除は、ビルドの全ファイルを置き、不要なファイルを消すので、バケットの全オブジェクトを対象にする必要がある。アクションは配置と削除だけに限っている',
    });

    // GitHub Actions のリポジトリ変数に設定する値
    new cdk.CfnOutput(this, 'BucketName', { value: bucket.bucketName });
    new cdk.CfnOutput(this, 'DistributionId', { value: distribution.distributionId });
    new cdk.CfnOutput(this, 'DeployRoleArn', { value: deployRole.roleArn });
  }
}
