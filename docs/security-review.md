# セキュリティレビューの規約

このリポジトリのセキュリティレビューで確かめる項目と、レビューの手順、レポートの形式を定めます。

## 1. 目的と対象

### 1.1 目的

サイトの構成に合った公開の指標に沿って、変更のたびに、また定期的に、同じ観点で点検できるようにします。指標に合わせない項目は理由と見直す条件を「3. リスク受容の台帳」に残します。

### 1.2 対象

| 対象 | 内容 |
|---|---|
| `web/` | SPA のソースコード、`index.html`、静的ファイル（`public/`）、構成図の SVG（`src/assets/architecture.svg`）、ブラウザテスト（`e2e/`）、依存パッケージ |
| `infra/` | CDK のスタック（S3、CloudFront、ACM、Route 53、IAM）、CSP の定義（`lib/content-security-policy.ts`）、依存パッケージ |
| `.github/` | GitHub Actions のワークフロー（`ci.yml`、`deploy.yml`）、Dependabot の設定 |
| `docs/` | 構成図の元データ（`architecture.drawio`）と、SVG に書き出すときの手順 |

CDK の外で用意するもの（Route 53 のホストゾーン、IAM の OIDC プロバイダー、GitHub の Environment の保護ルール、アカウント単位の S3 のパブリックアクセスブロック）は、コードから確かめられないため、レビューでは「コード外で確認が必要」として扱います。

### 1.3 対象外

今の構成には次のものがないため、対象外にします。

- 認証、認可、セッション管理、Cookie
- バックエンドの API、データベース、VPC
- 利用者が入力したデータの受け取りや保存（フォーム、ファイルのアップロード）

### 1.4 規約を見直すとき

次のいずれかを加えるときは、加える前にこの規約を見直し、必要な項目を足します。

- フォームの送信、外部の API との通信、外部へのデータ送信
- 認証や Cookie を使う機能
- CloudFront Functions、Lambda@Edge、オリジンの追加
- 外部のスクリプト、スタイル、フォント、画像の読み込み（CDN やアクセス解析を含む）
- 新しい AWS サービスや、GitHub Actions の新しいワークフロー

## 2. 採用する指標とチェックリスト

各項目の ID はこのリポジトリの中での番号です。「根拠」はその項目のもとにした指標の ID か節で、次のように書き分けます。

- 指標の ID だけを書いたもの：その要件やコントロールが、この項目と同じことを求めるか評価する。項目の一部にだけ当たるときは、当たる部分を括弧で書く
- 「参考」を付けたもの：考え方のもとにしたが、求める内容や評価の対象が項目と同じではない（評価の対象外のリソース、条件の違う要件、FSBP に含まれない Security Hub のコントロールなど）
- 「独自」：このリポジトリで決めた要件

AWS Well-Architected Framework の質問と OWASP HTTP Headers Cheat Sheet は、要件ではなく考え方の手引きなので、どれも「参考」にします。OWASP Top 10 CI/CD Security Risks の ID（CICD-SEC-1〜10）は、その項目で抑えるリスクを示します。

### 2.1 Web フロントエンドと HTTP ヘッダー（WEB）

基準：OWASP ASVS 5.0.0（主に V3 Web Frontend Security、V1 Encoding and Sanitization、V14.3.3、V15.2）、OWASP HTTP Headers Cheat Sheet

| ID | 確かめること | 根拠 | 主な確認先 |
|---|---|---|---|
| WEB-01 | CSP は `'self'` だけを許可し、`'unsafe-inline'`、`'unsafe-eval'`、ワイルドカード、外部のオリジンを含めない | ASVS V3.4.3（CSP で読み込む元を限る）。`'self'` だけに限るのは独自。参考：HTTP Headers Cheat Sheet（Content-Security-Policy） | `infra/lib/content-security-policy.ts` |
| WEB-02 | CSP に `object-src 'none'`、`base-uri 'none'`、`frame-ancestors 'none'`、`form-action 'none'`、`upgrade-insecure-requests` を含める | ASVS V3.4.3（`object-src`、`base-uri`）、V3.4.6（`frame-ancestors`）。`form-action` と `upgrade-insecure-requests` は独自 | 同上、`infra/test/infra.test.ts` |
| WEB-03 | CSP の文字列は 1 か所で定義し、CloudFront のレスポンスヘッダーポリシーと Playwright のテストの両方で使う。テストで CSP の違反が 0 件である | 独自（WEB-01、WEB-02 の検証） | `infra/lib/site-stack.ts`、`web/e2e/fixtures.ts` |
| WEB-04 | HSTS を 1 年以上で付ける。`includeSubDomains`（このホストの下のサブドメインに効く）と `preload` を付けるかどうかを判断している | ASVS V3.4.1（1 年以上。L2 以上はサブドメインにも適用）、V3.7.4（preload、L3）。参考：HTTP Headers Cheat Sheet（Strict-Transport-Security） | `infra/lib/site-stack.ts` |
| WEB-05 | `X-Content-Type-Options: nosniff`、`X-Frame-Options: DENY`、`Referrer-Policy` を付ける。オリジン（S3）の `Server` ヘッダーの値を閲覧者に返さない（CloudFront は自分の `Server: CloudFront` を付ける） | ASVS V3.4.4（nosniff）、V3.4.5（Referrer-Policy）。`X-Frame-Options` と `Server` は独自。参考：ASVS V3.4.6（X-Frame-Options は古い仕組み）、V13.4.6、HTTP Headers Cheat Sheet | `infra/lib/site-stack.ts` |
| WEB-06 | `Permissions-Policy`、`Cross-Origin-Opener-Policy`、`Cross-Origin-Resource-Policy` などのほかのヘッダーを付けるかどうかを判断している。付けるヘッダーの値は CSP と同じく 1 か所で定義し、CloudFront のレスポンスヘッダーポリシーと Playwright のテストの両方で使う | ASVS V3.4.8（COOP、L3）。参考：V3.5.8（CORP。認証の要るリソースが対象）、HTTP Headers Cheat Sheet | `infra/lib/custom-response-headers.ts`、`infra/lib/site-stack.ts`、`web/e2e/fixtures.ts` |
| WEB-07 | `dangerouslySetInnerHTML`、`innerHTML`、`outerHTML`、`insertAdjacentHTML`、`document.write`、`eval`、`new Function`、文字列を渡す `setTimeout` を使わない | ASVS V3.2.2。参考：V1.2 | `web/src/` |
| WEB-08 | リンクの URL は `https:` か同じサイトの中のパスだけで、`javascript:` や `data:` を使わない。外部から受け取った値を URL にしない | 独自。参考：ASVS V1.2.2（URL を動的に組み立てるときの要件） | `web/src/data/`、`web/src/sections/` |
| WEB-09 | 外部へのリンクを `target="_blank"` で開くときは `rel="noopener noreferrer"` を付ける | 独自 | `web/src/` |
| WEB-10 | スクリプト、スタイル、フォント、画像を外部の CDN から読み込まない（すべてビルドに含める） | 独自。参考：ASVS V3.6.1（条件を満たせば外部での配信を認める） | `web/index.html`、`web/src/index.css`、ビルドした `dist/index.html` |
| WEB-11 | 構成図の SVG に `<script>`、`<foreignObject>`（HTML のラベル）、イベントハンドラーの属性、外部への参照を含めない。SVG は `<img>` で表示する | 独自。参考：ASVS V1.3.4（利用者が送った SVG の要件） | `web/src/assets/architecture.svg`、`web/src/sections/Architecture.tsx`、README の運用メモ |
| WEB-12 | `localStorage` に機密情報を置かない。読み出した値は許可した値だけを受け付け、使えないときの例外で表示が止まらない | ASVS V14.3.3（機密情報を置かない）。値の検証と例外の扱いは独自 | `web/src/lib/theme.ts` |
| WEB-13 | ビルドした `index.html` にインラインのスクリプトとスタイルがない | 独自（WEB-01 の前提） | `web/dist/index.html`（`npm run build` のあと） |

### 2.2 AWS のインフラ（AWS）

基準：AWS Security Hub CSPM の AWS Foundational Security Best Practices（FSBP）v1.0.0 のコントロール、cdk-nag の `AwsSolutionsChecks`、AWS Well-Architected Framework のセキュリティの柱（参考）

FSBP の IAM.1 と IAM.21 は顧客管理ポリシーだけを評価し、インラインポリシーと OIDC の使い方は評価しません。CloudFront.5 と cdk-nag の CFR3 は、標準ログ（legacy）の設定だけを評価します。

| ID | 確かめること | 根拠 | 主な確認先 |
|---|---|---|---|
| AWS-01 | バケットのパブリックアクセスブロックの 4 つの設定をすべて有効にする。アカウント単位の設定も有効にする（コード外） | FSBP S3.1、S3.2、S3.3、S3.8 | `infra/lib/site-stack.ts` |
| AWS-02 | バケットをサーバー側で暗号化する | 独自（FSBP にあった S3.4 は廃止された） | 同上 |
| AWS-03 | バケットポリシーで HTTPS 以外のアクセスを拒否する | FSBP S3.5、AwsSolutions-S10 | 同上 |
| AWS-04 | バケットポリシーの読み取りの許可は、このディストリビューションの OAC だけにし、ほかのアカウントに許可しない | FSBP CloudFront.13、AwsSolutions-CFR7（OAC を使う）、FSBP S3.6（ほかのアカウントに許可しない）。読み取りをこのディストリビューションだけに限るのは独自 | 同上、`infra/test/infra.test.ts` |
| AWS-05 | バケットのサーバーアクセスログを取るかどうかを判断している | FSBP S3.9、AwsSolutions-S1。参考：Well-Architected SEC04（検出） | 同上 |
| AWS-06 | バケットの削除保護（削除ポリシー）、バージョニング、ライフサイクルを、復旧の方法と合わせて判断している | FSBP S3.13（ライフサイクル）。参考：Security Hub S3.14（バージョニング。FSBP には含まれない）、Well-Architected SEC10（インシデントへの対応） | 同上 |
| AWS-07 | ディストリビューションにデフォルトのルートオブジェクトを設定する | FSBP CloudFront.1 | 同上 |
| AWS-08 | ビューアーとの通信を HTTPS にリダイレクトする | FSBP CloudFront.3 | 同上 |
| AWS-09 | CloudFront のアクセスログを取るかどうかを判断している。標準ログ（v2）を使うときは、CloudFront.5 と CFR3 が評価しないので、ログが届いていることを別に確かめる | FSBP CloudFront.5、AwsSolutions-CFR3。参考：Well-Architected SEC04（検出） | 同上 |
| AWS-10 | AWS WAF を使うかどうかを判断している | FSBP CloudFront.6、AwsSolutions-CFR2 | 同上 |
| AWS-11 | 独自ドメインの証明書を SNI で使う | FSBP CloudFront.7、CloudFront.8 | 同上 |
| AWS-12 | 存在する S3 バケットだけをオリジンにする | FSBP CloudFront.12 | 同上 |
| AWS-13 | ビューアーとの TLS のセキュリティポリシーを、FSBP が勧めるもの（`TLSv1.2_2025` か `TLSv1.3_2025`）にするか、しない理由を残す | FSBP CloudFront.15。参考：AwsSolutions-CFR4（SSLv3、TLSv1 などの古い設定を検出する別のルール） | 同上 |
| AWS-14 | 地域による配信の制限を使うかどうかを判断している | AwsSolutions-CFR1 | 同上 |
| AWS-15 | 証明書の対象はサイトのドメインだけにし、DNS で検証する | 独自。参考：Well-Architected SEC09（転送中のデータの保護） | `infra/lib/certificate-stack.ts` |
| AWS-16 | A と AAAA のエイリアスレコードが、どちらもこのディストリビューションを指す | 独自。参考：Well-Architected SEC05（ネットワークの保護） | `infra/lib/site-stack.ts` |
| AWS-17 | GitHub Actions からは OIDC でロールを引き受け、長期のアクセスキーを使わない | 独自。参考：Well-Architected SEC02（ID の管理） | 同上、`.github/workflows/deploy.yml` |
| AWS-18 | ロールの信頼ポリシーは、`aud` を `sts.amazonaws.com` に、`sub` をオーナー ID とリポジトリ ID を含むリポジトリと production の Environment に、`StringEquals` で固定する | 独自。参考：Well-Architected SEC03（アクセス許可の管理） | `infra/lib/site-stack.ts`、`infra/lib/config.ts` |
| AWS-19 | デプロイ用ロールの権限は、このバケットへの配置・削除・一覧と、このディストリビューションの無効化だけにする。`*` のアクションや AWS 管理ポリシーを付けない | AwsSolutions-IAM4（AWS 管理ポリシー）、AwsSolutions-IAM5（ワイルドカード）。対象を配置・削除・一覧・無効化に限るのは独自。参考：FSBP IAM.1、IAM.21（このロールのインラインポリシーは評価の対象外）、Well-Architected SEC03 | 同上 |
| AWS-20 | cdk-nag の結果に、承認していない違反がないか、台帳に理由のある承認だけがある。cdk-nag は `npx cdk synth`、`npm test`、`npm run check:nag` で毎回動き、承認していない違反があると失敗する | cdk-nag `AwsSolutionsChecks` | `infra/bin/infra.ts`、`infra/test/infra.test.ts`、`infra/scripts/check-nag.ts` |
| AWS-21 | バケットで ACL を使わない（オブジェクトの所有者をバケットの所有者に固定する） | FSBP S3.12 | `infra/lib/site-stack.ts`（テンプレートに明示がなければコード外） |
| AWS-22 | オリジンのフェイルオーバーを使うかどうかを判断している | FSBP CloudFront.4 | `infra/lib/site-stack.ts` |
| AWS-23 | バケットに書き込める主体（バケットポリシーと、同じアカウントの IAM の主体に付いたポリシーの両方）と、書き込みの記録（CloudTrail の S3 のデータイベント）を把握している（コード外） | 独自。参考：Security Hub S3.22（FSBP には含まれない）、Well-Architected SEC03、SEC04 | AWS アカウントの設定 |
| AWS-24 | 証明書が有効期限の前に更新される（コード外）。RSA の鍵は 2,048 ビット以上にする | FSBP ACM.1（有効期限までの日数）、ACM.2（RSA の鍵長） | `infra/lib/certificate-stack.ts`、AWS アカウントの設定 |

### 2.3 CI/CD とサプライチェーン（CICD）

基準：GitHub Docs（「Security hardening for GitHub Actions」と、Environment の保護ルールのドキュメント）、OWASP Top 10 CI/CD Security Risks（CICD-SEC-1〜10）、OWASP ASVS 5.0.0 の V15.2（参考）

| ID | 確かめること | 根拠 | 主な確認先 |
|---|---|---|---|
| CICD-01 | ワークフローの `permissions` を最小にし、`id-token: write` はデプロイのジョブだけに付ける | GitHub（`GITHUB_TOKEN` の権限）、CICD-SEC-2、CICD-SEC-5 | `.github/workflows/` |
| CICD-02 | `actions/checkout` に `persist-credentials: false` を付ける | 独自、CICD-SEC-6 | 同上 |
| CICD-03 | GitHub 以外の作成者の Action を含め、すべての Action をコミットの完全な SHA で固定し、バージョンをコメントに残す | GitHub（サードパーティのアクションの使用。SHA での固定）。バージョンのコメントは独自。CICD-SEC-3、CICD-SEC-8 | 同上 |
| CICD-04 | デプロイは production の Environment で動かし、Environment でデプロイできるブランチを main に限る。main のワークフローを変更できる人と、変更するときのレビューの要件を把握している（どちらもコード外） | GitHub（Environment の保護ルール）。ワークフローを変更できる人の把握は独自。CICD-SEC-1 | `.github/workflows/deploy.yml`、README、リポジトリの設定 |
| CICD-05 | `run:` の中で `${{ ... }}` を直接展開しない。値は `env:` で渡し、シェルでは引用符で囲む | GitHub（スクリプトインジェクションのリスク）、CICD-SEC-4 | `.github/workflows/` |
| CICD-06 | デプロイと削除のシェルスクリプトは、途中のコマンドの失敗を見落とさない。古いアセットを消す処理（「Remove expired assets」）は、一覧の取得と解析がすべて成功してから削除を始め、オブジェクトのキーを改行や空白で区切らずにそのまま扱い、削除の直前に対象が `assets/` の下にあることを確かめる。`aws s3 sync --delete` でハッシュの付かないファイルを消す前の確認は、CICD-13 で扱う | 独自、CICD-SEC-7、CICD-SEC-9 | `.github/workflows/deploy.yml` |
| CICD-07 | `pull_request_target` や、フォークのコードに書き込み権限や秘密情報を渡すトリガーを使わない | 独自、CICD-SEC-4 | `.github/workflows/` |
| CICD-08 | `package-lock.json` をコミットし、CI とデプロイでは `npm ci` を使う | 独自、CICD-SEC-3 | `web/`、`infra/`、`.github/workflows/` |
| CICD-09 | デプロイ用のトークンを取れるジョブで動くサードパーティのコード（依存パッケージ、ビルドツール）の範囲を把握している | 独自、CICD-SEC-3、CICD-SEC-4、CICD-SEC-6 | `.github/workflows/deploy.yml` |
| CICD-10 | Dependabot で `github-actions` と両方の npm を更新し、`cooldown` を設定する。`cooldown` が効くのはバージョン更新だけで、セキュリティ更新と手動の lock ファイルの更新には効かないことを踏まえて判断する | 独自、CICD-SEC-3 | `.github/dependabot.yml` |
| CICD-11 | `npm audit` の結果を確かめ、許容した脆弱性は台帳に、アドバイザリ、依存元、理由、見直す条件を残す。修正したら、`npm ls` でバージョンを確かめ、`npm audit` をもう一度実行してアラートが消えたことを確かめる | 独自、CICD-SEC-3。参考：ASVS V15.2.1（文書にした更新と修正の期限を守る） | `web/`、`infra/`、README の運用メモ |
| CICD-12 | 秘密情報（アクセスキー、トークン、`.env`）を、リポジトリとビルドの成果物に含めない | 独自、CICD-SEC-6 | リポジトリ全体、`web/dist/` |
| CICD-13 | デプロイする成果物は、同じワークフローの実行でテストに通ったビルドだけにする。`aws s3 sync --delete` の前に、`index.html` と、そこから参照するファイルが `dist/` の中にそろっていることを確かめる。確かめる範囲（直接の参照、CSS と JavaScript からの参照、どこからも直接参照されない公開のファイル）を把握している | 独自、CICD-SEC-9 | `.github/workflows/deploy.yml` |
| CICD-14 | サイトの内容が書き換えられたときの戻し方を決めている。ハッシュ付きのファイルは `immutable` で 1 年キャッシュされ、CloudFront の無効化では閲覧者のブラウザのキャッシュは消えないことを踏まえる | 独自。参考：Well-Architected SEC10（インシデントへの対応） | `.github/workflows/deploy.yml` |

## 3. リスク受容の台帳

指標に合わせないと決めた項目を記録します。新しい項目はレビューのレポートに受容の候補として理由と見直す条件の案を書き、合意してからこの台帳に追記します。

| 項目 | 関連する指標・ルール ID | 理由 | 見直す条件 |
|---|---|---|---|
| S3 のサーバーアクセスログを取らない | AWS-05、FSBP S3.9、AwsSolutions-S1 | 公開するファイルだけを置くバケットで、中身は Git のコミットからビルドし直せる | 書き込める主体や経路を増やすとき |
| CloudFront のアクセスログを取らない | AWS-09、FSBP CloudFront.5、AwsSolutions-CFR3 | 静的な公開情報だけを配信し、利用者のデータを扱わない。CloudFront の標準のメトリクスで傾向は見られる | フォームや API など、利用者からの入力を受ける機能を加えるとき |
| AWS WAF を使わない | AWS-10、FSBP CloudFront.6、AwsSolutions-CFR2 | 静的なファイルだけを配信し、オリジンへの入力がない。WAF の月額の費用に見合う効果がない | オリジンに API や動的な処理を加えるとき、または転送量の異常な増加が起きたとき |
| 地域による配信の制限を使わない | AWS-14、AwsSolutions-CFR1 | 誰にでも公開するサイトで、配信する地域を限る理由がない | 地域によって配信できない内容を載せるとき |
| デプロイ用ロールの配置と削除の対象を、バケットの全オブジェクト（`バケット/*`）にする | AWS-19、AwsSolutions-IAM5[Resource::<Bucket83908E77.Arn>/*] | aws s3 sync --delete と古いアセットの削除は、ビルドの全ファイルを置き、不要なファイルを消すので、バケットの全オブジェクトを対象にする必要がある。アクションは配置と削除だけに限っている | デプロイの方法を `aws s3 sync` 以外に変えるとき、またはロールに別のアクションを足すとき |
| HSTS に `preload` を付けない | WEB-04、ASVS V3.7.4 | preload のリストには `morori.jp` のような登録できるドメインの単位で載るので、このサイトのホストだけでは決められない | `morori.jp` のすべてのホストを HTTPS だけで配信すると決めたとき |
| バケットのバージョニングを有効にしない | AWS-06、参考：Security Hub S3.14 | 中身は Git のコミットからビルドして再デプロイすれば戻せる | ビルドから作り直せないファイルを置くとき |
| オリジンのフェイルオーバーを使わない | AWS-22、FSBP CloudFront.4 | オリジンは 1 つの S3 バケットで、フェイルオーバーには別のバケットへの複製が要る。個人のポートフォリオで、そこまでの可用性は要らない | 可用性の目標を決めるとき |
| 依存パッケージが侵害されたときに、テストに通った成果物を経由してサイトの内容を書き換えたり消したりされるリスク | CICD-09、CICD-13 | ビルドのジョブは AWS のロールを引き受けられず、デプロイのジョブは依存パッケージを動かさない。依存パッケージは lock ファイルで固定している。成果物の書き換えまで見つける仕組みは、個人の静的なサイトには重い。書き換えられたら 5 章のとおりに戻す | 依存パッケージの侵害が公表されたとき、依存パッケージを大きく増やすとき、またはサイトで利用者の入力や認証を扱うとき |
| 配置の前の確認を、`index.html` が直接参照するファイルに限る | CICD-13 | CSS と JavaScript から参照するファイルの欠けは、ビルドのジョブの Playwright のテスト（400 以上の応答を失敗にする）で見つかる。悪意のある書き換えは、上の行で扱う | テストで読み込まないファイルを配信するとき、または `web/public/` の固定名のファイルを増やすとき |
| aws-cdk-lib 2.278.0 が同梱する minimatch 11.0.9 の GHSA-3924-r96c-gp9w（low） | CICD-11、npm audit | 合成のときだけに使い、パターンは CDK とこのリポジトリのコードで決まる。外部から受け取った値を渡さない | aws-cdk-lib が minimatch 11.0.10 以降を同梱したとき |
| jest が依存する glob の脆弱性（moderate）。glob 10.5.0 は GHSA-3g3m-2fjr-6pw4 と GHSA-c6wh-w8c3-cv3g、glob 13.0.7 は GHSA-qxr8-q827-836c と GHSA-c6wh-w8c3-cv3g | CICD-11、npm audit | jest の中だけで使い、パターンと探すディレクトリはこのリポジトリの設定で決まる。`ignore` のパターンに外部の値を渡さず、作業ディレクトリのパスに `{}` を含まない | jest の glob が 14.0.6 以降に上がったとき |
| jest が依存する minimatch 10.2.6、9.0.9 の GHSA-g3hv-75wg-m249、GHSA-c859-jr93-m5j4（moderate） | CICD-11、npm audit | jest の中だけで使い、パターンは `infra/jest.config.js` などこのリポジトリの設定で決まる | jest の minimatch が 11.0.10 以降に上がったとき（GHSA-c859-jr93-m5j4 の修正版は 11.0.8 だが、11.0.6〜11.0.9 には GHSA-3924-r96c-gp9w がある） |

依存パッケージの行は、2026-12-10 の `npm audit` と `npm ls` の結果をもとにしています（アラートは `infra/` だけで、`web/` は 0 件）。見直す条件に当たったら、`npm audit` をもう一度実行してアラートが消えたことを確かめ、行を外します。ここにないアラートが出たら、合意してから行を足します。

### 3.1 cdk-nag の承認との対応

cdk-nag の違反を承認するときは、次のとおりにします。

1. レビューのレポートに、受容の候補として理由と見直す条件の案を書く。
2. 合意したら、この台帳に行を足す。関連するルール ID には cdk-nag のルール ID（`AwsSolutions-S1` など）を書く。
3. CDK のコードで、違反が出たコンストラクトに `cdk.Validations.of(construct).acknowledge({ id, reason })` を付ける。`id` は台帳のルール ID、`reason` は台帳の「理由」と同じ内容にする。CDK の検証レポートは `AwsSolutions::AwsSolutions-S1` の形の ID を案内するが、この形では `npm run check:nag` と `npm test` の違反が消えないので使わない。
4. 承認は `npm run check:nag` の出力の「対象」に出たリソースにだけ付ける。承認は下のコンストラクトにも効くので、親のコンストラクト（スタック、アプリ、L2 のコンストラクト）に付けると、あとで加えたリソースの違反まで承認される。`AwsSolutions-IAM5` のように対象ごとに出るルールは、`AwsSolutions-IAM5[Resource::...]` の形で対象まで指定する。
5. 見直す条件に当たったら、承認を外して `npm run check:nag` で結果を確かめる。

## 4. レビューの手順

### 4.1 実施するとき

- `infra/` のスタック、CSP の定義、`.github/workflows/` を変えたとき
- `web/` で外部との通信、外部のリソース、DOM の操作、ブラウザのストレージを加えたとき
- 依存パッケージのメジャーバージョンを上げたとき（aws-cdk-lib、React、Vite、cdk-nag など）
- 「1.4 規約を見直すとき」に当たる変更をするとき
- 定期点検（3 か月ごとを目安にする）

### 4.2 手順

コマンドはどれもリポジトリの最上位で実行します。

1. 対象のコミットを決める（`git rev-parse --short HEAD`）。
2. cdk-nag で検査する。

   ```sh
   (cd infra && npm run check:nag)
   ```

   cdk-nag は `npx cdk synth` と `npm test` でも毎回動き、承認していない違反があると失敗します。違反の一覧を見るときは、このスクリプトを使います。

3. 既存のテストを実行する。

   ```sh
   (cd infra && npm run build && npm test)
   (cd web && npm run lint && npm run test:e2e)
   ```

4. 依存パッケージの脆弱性を確かめる（外部と通信します）。

   ```sh
   (cd web && npm audit)
   (cd infra && npm audit)
   ```

   アラートが出たら、`npm ls <パッケージ名>` で依存元を確かめ、台帳の行が対象にする範囲（パッケージ、依存元、アドバイザリ）に入るかを照らし合わせます。

5. 「2. 採用する指標とチェックリスト」の全項目を、コードと手順 2〜4 の結果に照らして確かめる。
6. 検出した事項ごとに、「修正を勧める」か「リスク受容の候補」かを決め、受容の候補には理由と見直す条件の案を付ける。
7. 「4.3 レポートの形式」でレポートを書く。リスク受容は合意してから台帳に追記する。

### 4.3 レポートの形式

```markdown
# セキュリティレビューのレポート

- 対象のコミット：<短い SHA>（<コミットの件名>）
- 実施日：YYYY-MM-DD
- 実施したこと：<実行したコマンドと結果の要約>
- 実施しなかったこと：<理由>

## サマリー

<重大度ごとの件数と、主な検出事項>

## 検出事項

| No. | 重大度 | 指標 ID | 対象のファイルと行 | 現状とリスク | 修正案、またはリスク受容の案 |
|---|---|---|---|---|---|

## 準拠を確かめた項目

| 指標 ID | 結果 | 証跡（ファイルと行、テスト名、コマンドの出力） |
|---|---|---|

## コード外で確認が必要な項目

## 次のアクションの判断リスト

- [ ] No. 1：修正する／リスクを受容する（理由の案：…）
```

重大度は高・中・低・情報の 4 段階にします。

- 高：閲覧者やサイトの内容、AWS の資源に、すぐに悪用できる経路がある
- 中：悪用には条件が要るが、影響が大きい。または指標の必須の項目に合っていない
- 低：影響が小さいか、ほかの対策で抑えられている
- 情報：今は問題がないが、判断を残しておくとよいこと

「準拠を確かめた項目」の結果は、「準拠」「一部確認」「未対応」「判断待ち」「コード外」のどれかにします。証跡で確かめられた範囲を超えて「準拠」にしません。

## 5. サイトの内容が書き換えられたときの戻し方

ハッシュ付きのファイル（`assets/` の下）は `Cache-Control: public, max-age=31536000, immutable` で配信しているので、閲覧者のブラウザに 1 年キャッシュされます。CloudFront の無効化では、ブラウザのキャッシュは消えません。また、Deploy ワークフローは配置のすぐあとに CloudFront を無効化するので、S3 に残っている古いオブジェクトは、リクエストがあれば CloudFront にもう一度キャッシュされます。

1. 信頼できるコミットの main で Deploy ワークフローを実行し、ビルドし直したファイルを配置する。`index.html`、`favicon.png`、`badges/` の画像などのハッシュの付かないファイルは、配信されている内容が信頼できるビルドのファイルと同じかを確かめる。`aws s3 sync` はサイズが同じで更新日時が新しくないファイルを送らないので、違っていたら、信頼できるビルドのそのファイルを `aws s3 cp` で上書きし、もう一度確かめる。
2. 書き換えられたハッシュ付きのファイル（`assets/` の下）は、同じ中身からビルドし直しても URL が変わらず、ブラウザに残った書き換えられたファイルが使われ続ける。ファイル名のハッシュはファイルの中身から決まるので、`vite.config.ts` で出力のファイル名の付け方を変えるなどして、書き換えられたファイルの URL が変わるようにしてデプロイし直す。書き換えられたファイルそれぞれについて、新しい URL から正しい内容が配信されることと、今の参照元（`index.html`、CSS、JavaScript）が古い URL を参照していないことを確かめる。
3. 手順 1 と 2 を確かめたあとで、書き換えられた古いハッシュ付きのキーだけを S3 から手で消し、そのパスを CloudFront で無効化する。手順 1 で戻したファイルと、今のビルドで使うファイルは消さない。古いアセットを消す処理は 30 日たつまで消さないので、待たずに手で消す。
