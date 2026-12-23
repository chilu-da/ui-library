# UI Library

[UI Library](https://ui-library.ogtmchiluda.workers.dev/) はUIの名称と操作を調べる日本語の図鑑です。項目を開くと操作例が表示されます。検索語、カテゴリ、比較対象、開いているタブはURLに含まれます。外観などの設定はブラウザに保存します。

## 構成

- React、Tailwind CSS、shadcn/ui と Lucide を画面共通で使用します。shadcn/ui は公式レジストリの New York 版をリポジトリに収録しています。
- source/catalog.txt は図鑑の原稿です。source/collections.txt と src/systems.js で各コレクションを定義します。共通の部品が複数のコレクションに登場します。
- src/model.js が各製品の名称と共通項目を対応付けます。src/sample.jsx と src/extended.jsx に操作例、src/charts.jsx にチャートを実装しています。見出しと操作が近い項目は実装を共有します。
- Material 1 は material-design-lite、Material 2 は material-components-web をそれぞれ独立したフレームで読み込み、Material 3 は @material/web のカスタム要素を使います。依存パッケージは npm から取得し、ビルド時に配信物に含めます。閲覧ごとの外部 API 呼び出しはありません。
- src/availability.js は各ライブラリの実装を使う項目を判別します。公式部品に独自の操作を加えた例もあります。独自の Web 操作例や Material 3 の組み合わせ例は公式の単体部品と区別しています。Apple HIG の例は Web 用で、OS の純正部品ではありません。
- 図鑑の例は端末内で試すためのものです。決済、認証、外部サービスへの送信は行いません。マイクなどの機能は端末の対応とユーザーの許可が必要です。
- ビルド出力の licenses.txt と各バンドルのライセンス表示を配信してください。
