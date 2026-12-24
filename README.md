# UI Library

Link: https://ui-library.ogtmchiluda.workers.dev/ 

UIの名称と操作を調べる日本語の図鑑です。
項目を開くと操作例が表示されます。検索語、カテゴリ、比較対象、開いているタブはURLに含まれます。外観などの設定はブラウザに保存します。

## 構成

- サイトの画面には React、Tailwind CSS、shadcn/ui、Phosphor Icons を使用します。実例には各提供元の表示を残しています。shadcn/ui は公式レジストリの New York 版をリポジトリに収録しています。
- source/catalog.txt は図鑑の原稿です。source/collections.txt と src/systems.js で各コレクションを定義します。共通の部品が複数のコレクションに登場します。
- src/model.js が各製品の名称と共通項目を対応付けます。src/sample.jsx と src/extended.jsx に操作例、src/charts.jsx にチャートを実装しています。見出しと操作が近い項目は実装を共有します。
- Material 1 は material-design-lite、Material 2 は material-components-web をそれぞれ独立したフレームで読み込み、Material 3 は @material/web のカスタム要素を使います。依存パッケージは npm から取得し、ビルド時に配信物に含めます。Material の操作例はローカルパッケージを使用しています。
- src/availability.js は各ライブラリの実装を使う項目を判別します。公式部品に独自の操作を加えた例もあります。独自の Web 操作例や Material 3 の組み合わせ例は公式の単体部品と区別しています。Apple HIG は収録していません。
- 図鑑の例は端末内で試すためのものです。決済、認証、外部サービスへの送信は行いません。マイクなどの機能は端末の対応とユーザーの許可が必要です。
- ビルド出力の licenses.txt と各バンドルのライセンス表示を配信してください。

- Fluent UI React / Web Components、Carbon、Primer React、Gutenberg、shadcn/ui、Ant Design の公式公開インデックス・レジストリ・デモIDから抽出した817グループ、4,602実例を掲載。状態やバリエーション、ブロックを含みます。各実例は提供元のデモを直接埋め込み、公式リンクも付けています。提供元の変更や通信制限により表示されない場合があります。
- モーションはAnimate.cssの全98効果とWeb Animations APIの156操作例、Fluent Motion公式実例を掲載。Material 1/2/3等のローカルパッケージ操作例と公式デモの直接埋め込みを区別しています。

