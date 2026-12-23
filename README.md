# UI Library

[UI Library](https://ui-library.ogtmchiluda.workers.dev/) はUIの名称と操作を調べる日本語の図鑑です。項目を開くと操作例が表示されます。検索語、カテゴリ、比較対象、開いているタブはURLに含まれます。外観などの設定はブラウザに保存します。

## ローカルで動かす

Node.js 22 以降と npm を使います。

```sh
npm ci
npm run build
npm test
python3 -m http.server 8133 --directory dist
```

ブラウザのテストは、上のサーバーを起動したまま別のターミナルから実行します。

```sh
npx playwright install chromium
node tests/live.cjs
node tests/actions.cjs
```

既存の Chromium 実行ファイルを使う場合は環境変数 CHROME にパスを指定できます。別の環境を確認する場合は BASE_URL に末尾が / のURLを指定してください。

## 構成

- React、Tailwind CSS、shadcn/ui と Lucide を画面共通で使用します。shadcn/ui は公式レジストリの New York 版をリポジトリに収録しています。
- source/catalog.txt は図鑑の原稿です。source/collections.txt と src/systems.js で各コレクションを定義します。共通の部品が複数のコレクションに登場します。
- src/model.js が各製品の名称と共通項目を対応付けます。src/sample.jsx と src/extended.jsx に操作例、src/charts.jsx にチャートを実装しています。見出しと操作が近い項目は実装を共有します。
- Material 1 は material-design-lite、Material 2 は material-components-web をそれぞれ独立したフレームで読み込み、Material 3 は @material/web のカスタム要素を使います。依存パッケージは npm から取得し、ビルド時に配信物に含めます。閲覧ごとの外部 API 呼び出しはありません。
- src/availability.js は各ライブラリの実装を使う項目を判別します。公式部品に独自の操作を加えた例もあります。独自の Web 操作例や Material 3 の組み合わせ例は公式の単体部品と区別しています。Apple HIG の例は Web 用で、OS の純正部品ではありません。
- 図鑑の例は端末内で試すためのものです。決済、認証、外部サービスへの送信は行いません。マイクなどの機能は端末の対応とユーザーの許可が必要です。
- ビルド出力の licenses.txt と各バンドルのライセンス表示を配信してください。

## 公開

Cloudflare Workers の静的アセットとして dist の中身を公開します。設定は wrangler.jsonc にあります。認証済みの環境ではビルド後に次のコマンドで更新できます。

```sh
npx wrangler deploy
```

ダッシュボードから更新する場合は dist の直下にある全ファイルをまとめてアップロードします。GitHub への push だけではデプロイされません。
