# soundwich 追加機能アップデート

対象リポジトリ: `Urei0/sound-wich`
公開URL: https://urei0.github.io/sound-wich/

## 1. GitHubへアップロードするファイル

このパッケージにある以下のファイルを、GitHubリポジトリのルート（`index.html` がある階層）へ上書きアップロードしてください。

- `app.js`
- `firebase-bootstrap.js`
- `firebase-config.js`
- `firestore.rules`
- `index.html`
- `styles.css`
- `ogp.png`

`ogp.png` はリポジトリの一番上に置きます。LINEなどのリンクプレビュー用画像です。`ogp.svg` は編集用の元画像なので、サイト表示に必須ではありません。

`cloudflare-worker/` はWorkerとして別途デプロイするコードです。GitHubに置いてもAPIキーは含まれませんが、CloudflareのダッシュボードへWorkerを作る際は別ZIP内の `src/index.js` を使ってください。

## 2. 追加した機能

- 投稿者本人によるコメント本文の編集・削除
- 参加者本人によるトークルーム退出
- `@` 入力時のルームメンバー候補表示とメンション表示
- `<b>太字</b>` と `**太字**` の表示
- `@gemeni 質問` または `@gemini 質問` でGeminiに質問
- Geminiはルーム内の直近最大30件のテキスト投稿を文脈として利用し、回答をGemini名義で投稿
- soundwichロゴを使ったOGP（`ogp.png`）

Geminiに送るのはテキストのみです。画像ファイルそのものは送信しません。実行前に確認画面を表示します。無料枠ではGoogleが送信内容をサービス改善に使用する場合があるため、個人情報・秘密情報を送らないでください。

## 3. Firebase Firestoreルールの更新

GitHubへ `firestore.rules` をアップロードしただけでは、Firebaseのルールは更新されません。

1. Firebase Consoleで対象プロジェクト `soundwich-e87b2` を開く。
2. Firestore Database → ルールを開く。
3. このパッケージの `firestore.rules` を開いて全文コピーする。
4. Firebaseのルール編集欄に全文貼り付ける。
5. 公開を押す。

今回のルールでは、ログイン中のルームメンバーに限定してメッセージを読めるようにし、コメント編集・削除は投稿者本人だけに許可します。退出は自分自身のメンバー文書と自分の参加記録だけ削除できます。ルーム人数・コメント数の変更も、1人または1件の増減に制限しています。

## 4. Cloudflare WorkersでGeminiを使う

Gemini APIキーをGitHubの `firebase-config.js` やWorkerのソースコードへ書かないでください。Cloudflareの暗号化Secretとして登録します。

別ZIP `soundwich-cloudflare-worker.zip` を解凍し、次の手順で設定してください。

1. Cloudflare Dashboard → Workers & Pages → Create → Workerを作成。
2. Worker名は `soundwich-gemini` などにする。
3. 作成後にEdit codeを開き、別ZIPの `src/index.js` の内容をすべて貼り付けてDeploy。
4. WorkerのSettings → Variables and Secretsで次を登録。

### Secret（暗号化Secret）

- `GEMINI_API_KEY`: あなたが持っているGemini APIキー

### Text variables

- `FIREBASE_PROJECT_ID`: `soundwich-e87b2`
- `FIREBASE_WEB_API_KEY`: Firebaseの `firebase-config.js` にある `apiKey` と同じ値
- `GEMINI_MODEL`: `gemini-3.8-flash`
- `ALLOWED_ORIGIN`: `https://urei0.github.io`

5. 保存してWorkerを再Deploy。
6. Workerの `https://....workers.dev` URLをコピー。
7. GitHubの `firebase-config.js` を開き、末尾の空欄を実際のWorker URLに変更。

```js
window.SOUNDWICH_GEMINI_WORKER_URL = "https://あなたのWorker名.あなたのアカウント.workers.dev";
```

8. `firebase-config.js` をCommit changesしてGitHub Pagesへ反映。

カスタムドメインを使う場合はWorkerの `ALLOWED_ORIGIN` もそのサイトのOriginへ変更してください（末尾スラッシュやパスは含めません）。

## 5. Geminiの使い方

チャット入力欄に次のように入力して送信します。

- `@gemeni 今日の会話を要約して`
- `@gemini この案のメリットとデメリットを整理して`
- `@gemeni`（質問がなければ直近会話の要約を依頼）

呼び出し前に確認が出ます。了承すると直近最大30件のテキスト会話と質問がGoogle Geminiへ送信されます。画像は送信しません。

## 6. 注意

- Gemini APIの無料枠・利用可能モデル・レート制限は変更されることがあります。モデル利用可否や残り枠はGoogle AI Studio / Gemini APIの管理画面で確認してください。
- Gemini APIの無料枠では、送信内容がGoogleのサービス改善に使われる場合があります。パスワード、住所、電話番号、健康情報、個人を特定できる情報、他人の秘密は送らないでください。
- Cloudflare Workers Freeには日次リクエスト数とCPU時間などの上限があります。上限を超えるとWorkerがエラーになります。
- Workerの簡易レート制限はWorkerインスタンス内のベストエフォート方式で、強固な全体共有制限ではありません。公開運用を広げる場合はCloudflare側のRate Limiting等を追加してください。
- LINEのOGPプレビューはキャッシュされる場合があります。更新後すぐに古い画像が出ても、反映まで時間がかかることがあります。
