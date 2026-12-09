// 2 つのスタックを cdk-nag の AwsSolutions のルールで検査し、違反を表示する
// 承認（acknowledge）していない違反があれば、終了コード 1 で終わる
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import * as cdk from 'aws-cdk-lib/core';
import { AwsSolutionsChecks } from 'cdk-nag';
import { context } from '../cdk.json';
import { CertificateStack } from '../lib/certificate-stack';
import { config } from '../lib/config';
import { SiteStack } from '../lib/site-stack';

// 合成の出力は作業ディレクトリに残らないように一時ディレクトリに置き、終わったら消す
const outdir = fs.mkdtempSync(path.join(os.tmpdir(), 'cdk-nag-'));
try {
  // cdk synth と同じ機能フラグで合成する
  const app = new cdk.App({ context, outdir });
  const env = { account: '111111111111' };
  const certificateStack = new CertificateStack(app, 'PortfolioCertificate', {
    env: { ...env, region: 'us-east-1' },
    crossRegionReferences: true,
    domainName: config.domainName,
    hostedZone: config.hostedZone,
  });
  new SiteStack(app, 'PortfolioSite', {
    env: { ...env, region: config.region },
    crossRegionReferences: true,
    domainName: config.domainName,
    hostedZone: config.hostedZone,
    certificate: certificateStack.certificate,
    githubRepository: config.githubRepository,
    githubEnvironment: config.githubEnvironment,
  });
  // 合成のときに作られるリソースやポリシーも検査するように、先に合成する
  app.synth();

  const report = new AwsSolutionsChecks(app, { verbose: true }).validateScope(app);
  for (const violation of report.violations) {
    console.log(`[${violation.severity ?? 'unknown'}] ${violation.ruleName}`);
    console.log(`  説明: ${violation.description}`);
    if (violation.fix) console.log(`  修正のヒント: ${violation.fix}`);
    console.log('  対象:');
    for (const resource of violation.violatingResources) {
      const target = resource.constructPath ?? resource.resourceLogicalId ?? '(不明)';
      console.log(`    - ${target} (${resource.locations.join(', ')})`);
    }
    console.log('');
  }

  const resourceCount = report.violations.reduce((sum, v) => sum + v.violatingResources.length, 0);
  console.log(
    report.success
      ? '承認していない違反はありません。'
      : `承認していない違反が ${report.violations.length} 件のルール、のべ ${resourceCount} 件のリソースで見つかりました。`,
  );
  if (!report.success) process.exitCode = 1;
} finally {
  fs.rmSync(outdir, { recursive: true, force: true });
}
