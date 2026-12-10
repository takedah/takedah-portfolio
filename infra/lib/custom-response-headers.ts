// CloudFront のレスポンスヘッダーポリシーでカスタムヘッダーとして付けるヘッダー。web のブラウザテストでも同じ値を使う
// web には aws-cdk-lib を入れていないので、このファイルでは aws-cdk-lib を import しない
export const customResponseHeaders: Record<string, string> = {
  // このサイトで使わないブラウザの機能を止める
  'Permissions-Policy': 'camera=(), geolocation=(), microphone=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
};
