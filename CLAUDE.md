# CLAUDE.md

## プロジェクトの概要

takedah のポートフォリオサイトです。React、TypeScript、Vite で作った静的な SPA を非公開の S3 バケットに置き、CloudFront（OAC）で配信します。インフラは AWS CDK の 2 つのスタック（us-east-1 の証明書と、東京リージョンのサイト）で管理し、サイトのデプロイと CI は GitHub Actions（OIDC で AWS の認証）で行います。

| ディレクトリ | 内容 |
|---|---|
| `web/` | サイト。`e2e/` に Playwright のテスト |
| `infra/` | CDK のアプリ。設定は `lib/config.ts`、CSP は `lib/content-security-policy.ts`、CSP 以外の追加のヘッダーは `lib/custom-response-headers.ts` |
| `.github/` | ワークフロー（`ci.yml`、`deploy.yml`）と Dependabot の設定 |
| `docs/` | 構成図の元データ（`architecture.drawio`）と、セキュリティレビューの規約（`security-review.md`） |

## 開発と検証のコマンド

どれもリポジトリの最上位で実行します。

```sh
(cd web && npm run lint && npm run build)
(cd web && npm run test:e2e)              # ビルドしてから Playwright を実行する
(cd infra && npm run build && npm test)   # cdk-nag の検査も含む
(cd infra && npm run check:nag)           # cdk-nag の違反の一覧を出す。承認していない違反があると終了コード 1
(cd infra && npx cdk synth --quiet)       # 合成のたびに cdk-nag で検査し、承認していない違反があると失敗する
```

実行環境には次の制約があります。

- `web` の `npm run test:e2e` は、プレビューサーバーが `127.0.0.1:4173` で待ち受けるので、ローカルのポートを使えない環境では動きません。
- `infra` の `npx cdk synth` は、`cdk.json` の `app` が `tsx` の CLI を起動し、`tsx` が UNIX ソケットで待ち受けるので、それを許さない環境では動きません。`npm test` と `npm run check:nag` はソケットを使わないので、cdk-nag の検査はこの 2 つで確かめられます。
- `npm ci`、`npm install`、`npm audit` は外部と通信します。

## 変更するときに守ること

- CSP は `'self'` だけを許可し、`'unsafe-inline'`、`'unsafe-eval'`、外部のオリジンを足さない。CSP は `infra/lib/content-security-policy.ts` だけで、CSP 以外の追加のヘッダーは `infra/lib/custom-response-headers.ts` だけで定義し、CloudFront と Playwright のテストで同じものを使う。この 2 つのファイルは web からも読み込むので、aws-cdk-lib を import しない。
- `index.html` にインラインのスクリプトとスタイルを書かない。外部の CDN からスクリプト、スタイル、フォントを読み込まない。
- `dangerouslySetInnerHTML`、`innerHTML`、`eval`、`new Function` などの、文字列を HTML やコードとして扱う API を使わない。リンクの URL は `https:` か同じサイトの中のパスにする。
- `localStorage` に機密情報を置かない。読み出した値は許可した値だけを受け付ける。
- サイトの UI やスタイルを変えるときは、ルートの `DESIGN.md`（デジタル庁デザインシステムのトークンと Apple Human Interface Guidelines に基づくデザインの規約）に従う。色、タイポグラフィ、余白、角丸、動きは、`DESIGN.md` に定義した役割とルールに沿って選ぶ。
- 構成図を SVG に書き出すときは、ラベルの折り返し（`whiteSpace=wrap`）を使わない（HTML のラベルが書き出されるため）。
- S3 バケットは公開せず、CloudFront の OAC からだけ読み取る。バケットポリシーの HTTPS の強制を外さない。
- デプロイ用ロールの信頼ポリシーの `aud` と、オーナー ID・リポジトリ ID・Environment を含む `sub` の条件を変えない。ロールの権限はデプロイに要るアクションと対象のリソースだけにする。
- GitHub Actions の Action はコミットの完全な SHA で固定し、`permissions` は最小にし、`actions/checkout` には `persist-credentials: false` を付ける。`run:` の中で `${{ ... }}` を直接展開せず、`env:` で渡す。
- cdk-nag の違反の承認（`Validations.of(...).acknowledge(...)`）と、リスク受容の台帳への追記は、合意を得てから行う。合意する前の受容の候補はレビューのレポートに書く。承認は、違反が出たリソースにだけ付ける（`docs/security-review.md` の 3.1）。
- インフラ、CSP、ワークフローを変えたら、`infra` の `npm test` と `npm run check:nag` を実行する。cdk-nag は合成とテストで毎回動くので、違反を承認しないまま残すと CI が失敗する。

## セキュリティレビュー

セキュリティレビューを頼まれたら、`docs/security-review.md` のチェックリスト、手順、レポートの形式に従います。`(cd infra && npm run check:nag)` の結果と、`npm audit` の結果（取れないときは取れなかったことを書く）を合わせて、チェックリストの全項目を確かめます。受容の候補はレポートに書き、台帳への追記と承認は合意を得てから行います。
