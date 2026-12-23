# UI Library

[サイトを開く](https://ui-library.ogtmchiluda.workers.dev/)

日本語でUIの名称、形、使い方を調べる静的な図鑑。905項目と10コレクションの対応例、12種類のモーションを収録しています。ソースは外部APIやデータベースに依存しません。

## ローカルで開く

リポジトリのルートで `python3 -m http.server 8091 --directory public` を実行し、http://127.0.0.1:8091/ を開きます。ブラウザの履歴、URLのクエリ、表示設定用のlocalStorageを使います。検索画面は / キーでも開けます。

## 更新と検査

- source/catalog.txt は項目名、説明、図の指定、source/collections.txt は各コレクションの参照先と項目名です。対応する共通名は public/model.js にあります。
- Python 3.10 以降で `python3 source/build.py` を実行し、生成した public/data.js も一緒にコミットします。件数を変更するときは、生成処理とテストの件数も見直してください。
- Node.js 22.12 以降で `node tests/catalog.mjs` を実行すると、分類、各項目の出力、検索、設定をブラウザなしで検査できます。
- ブラウザ検査は Playwright の chromium が必要です。`npm install --no-save playwright` と `npx playwright install chromium` の後、サーバーを起動した状態で `node tests/browser.cjs` を実行します。公開後は末尾が / の本番URLを環境変数 BASE_URL に指定できます。

## Cloudflare Workers

配信先は [ui-library.ogtmchiluda.workers.dev](https://ui-library.ogtmchiluda.workers.dev/) です。Workers の静的アセットとして public の内容だけを直接公開しています。GitHub からの自動デプロイは未設定です。

1. main の最新内容を取得し、上記の検査を行います。
2. Cloudflare の既存の ui-library Worker で静的アセットの新しいバージョンをアップロードします。ZIP の直下に index.html と _headers を含む public 内の全ファイルを置いてください。CLI を使う場合は、対象アカウントを確認してリポジトリのルートから `npx wrangler deploy` を実行できます。
3. 公開後に `BASE_URL=https://ui-library.ogtmchiluda.workers.dev/ node tests/browser.cjs` で主要な画面と導線を検査します。

## 見本

図と比較用のスタイルは構造を説明するための独自の表現です。同じ構造の項目は一部の図を共有します。主要な部品は詳細で操作できます。設計の説明にはカテゴリ共通の指針を含みます。各製品の正確な仕様と利用条件は各コレクションの出典を参照してください。
