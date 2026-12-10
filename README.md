# 今回の修正版（2026-12-10）

- プロフィール名の変更後、過去コメントもルーム内の最新メンバー情報から表示名を解決するよう修正しました。
- メンバーの公開プロフィールに自己紹介（bio）を保存するようにしました。
- チャットの相手アイコンを押すと「この人について」、自己紹介、公開ユーザーIDを表示します。IDコピーもできます。
- Firebase認証確認からFirestore初期同期まで、指定のSANDWICH三角形ローダーを表示するようにしました。
- ログイン画面を不透明なクリーム色背景にし、青い仮ロゴ・アプリ背面のプロフィール名が透けて見える問題を修正しました。ロゴの三角形と文字はユーザー指定の黒系デザインにしています。
- スマホでルームを作るときは、最初にルーム名だけを入力し、入力後に「次へ」が現れる2段階表示にしました。背景やトークIDの詳細設定を次の画面にまとめ、キーボード表示時も入力画面と操作ボタンが見えるようにしました。

**既にGitHubへ公開している場合：** この修正版ZIPの中身でGitHubの既存ファイルを上書きアップロードしてください。さらに、Firebase Console → Firestore Database → ルールで、このZIPの `firestore.rules` を再度貼り付けて「公開」してください。今回 `bio` フィールドの更新許可を追加しています。

---

# soundwich — GitHub Pages + Firebase版

このZIPは、元の `index.html` / `styles.css` / `app.js` の画面をベースに、GoogleログインとFirestoreの共有データベースを接続するための一式です。

## 構成と無料枠に関する重要事項

- ログイン：Firebase Authentication（Google）
- ユーザー・ルーム・コメント・いいね・投票・既読・アラーム：Cloud Firestore
- 画像：Cloudinaryの無料プランに保存し、Firestoreには画像URLだけ保存
- Web公開：GitHub Pages
- FirebaseはSpark（無料）プランを想定しています。
- Firebase Cloud Storageは現在Sparkプランではバケットを利用できません。そのため画像だけCloudinaryを使います。Cloudinary無料プランは月25クレジットで、画像の保存・配信・変換に消費されます。

## ZIP内のファイル

| ファイル | 役割 |
|---|---|
| `index.html` | 画面本体。Firebase初期化スクリプトを読み込みます |
| `styles.css` | 元の画面デザイン＋空状態の表示 |
| `app.js` | UI処理。Firestoreのデータを表示・更新します |
| `firebase-config.js` | Firebase Web設定とCloudinary設定を入力する場所 |
| `firebase-bootstrap.js` | Googleログイン、Firestore同期、画像アップロード |
| `firestore.rules` | Firestoreのアクセス制御ルール |
| `loader.html` | 元のローディング画面単体確認用 |
| `DB_SPEC-original.md` | 提供された元データベース仕様書 |

---

# 1. Firebase側の設定

## 1-1. Firebaseプロジェクトを作成

1. [Firebase Console](https://console.firebase.google.com/) を開き、Googleアカウントでログインします。
2. 「プロジェクトを追加」でプロジェクトを作成します。
3. Google Analyticsは必須ではありません。今回の構成では無効で構いません。
4. 課金プランは **Spark（無料）** のままにします。Cloud Storageを利用するためにBlazeへ変更する必要はありません（このZIPではCloudinaryを使います）。

## 1-2. Webアプリを登録

1. Firebaseプロジェクトの概要から「ウェブアプリを追加（`</>`）」を選びます。
2. アプリ名は `soundwich` など任意です。
3. Firebase Hostingの設定は不要です（Web公開はGitHub Pagesを使います）。
4. 表示されたFirebase設定値を控えます。

## 1-3. Googleログインを有効にする

1. Firebase Console → **Authentication** → **始める** を開きます。
2. **Sign-in method（ログイン方法）** で **Google** を有効にします。
3. サポートメールを選び、保存します。
4. **Authentication → Settings → Authorized domains（承認済みドメイン）** に、後で公開するGitHub Pagesのホスト名を登録します。
   - 例：`yourname.github.io`
   - リポジトリ名の `/soundwich/` などパス部分は登録しません。
   - ローカルテスト用に `localhost` も登録してください。

## 1-4. Cloud Firestoreを作成

1. Firebase Console → **Firestore Database** → **データベースを作成**。
2. エディションは **Standard** を選びます。
3. ロケーションは利用者に近い場所を選択します。日本向けなら候補として `asia-northeast1`（東京）を検討してください。
4. ロケーションは後から簡単に変更できないので、作成前に確認してください。
5. 作成後、**ルール** タブを開きます。
6. ZIP内の `firestore.rules` の内容をすべて貼り付け、**公開** を押します。

## 1-5. Firebase設定値を入力

ZIP内 `firebase-config.js` をテキストエディタで開きます。

Firebase Console → プロジェクトの設定 → 全般 → マイアプリ → SDKの設定と構成（Config）に表示された値を、同じ項目へ貼り付けてください。

例（値は必ず自分のFirebaseプロジェクトのものに置き換えること）：

```js
window.SOUNDWICH_FIREBASE_CONFIG = {
  apiKey: "実際のapiKey",
  authDomain: "プロジェクトID.firebaseapp.com",
  projectId: "プロジェクトID",
  appId: "実際のappId",
  messagingSenderId: "実際のmessagingSenderId"
};
```

`firebase-config.js` にある `YOUR_...` のままではログインできません。

Firebase Web設定はブラウザへ配布する公開設定です。**サービスアカウントの秘密鍵、Admin SDKの秘密鍵、Cloudinary API Secretなどを絶対に書かないでください。**

---

# 2. 画像保存（Cloudinary無料プラン）

Firebase StorageはSparkプランでは利用できないため、画像の保存先としてCloudinaryを利用します。

1. [Cloudinary](https://cloudinary.com/) でFreeプランのアカウントを作成します。
2. Consoleで **Product Environment → Settings → Upload → Upload presets** を開きます。
3. **Add upload preset** でプリセットを作成します。
4. Signing Modeを **Unsigned** にします。
5. 可能な範囲で次の制限を設定します。
   - Allowed formats：`jpg,jpeg,png,webp,gif`
   - Folder：`soundwich`
   - `disallow_public_id`：有効（項目が表示される場合）
   - 受信時の変換設定：幅・高さの上限を1280px程度に制限
6. 保存し、Cloud nameとUpload preset nameを控えます。
7. `firebase-config.js` の次の部分を埋めます。

```js
window.SOUNDWICH_CLOUDINARY_CONFIG = {
  cloudName: "自分のCloud name",
  uploadPreset: "作成したUnsigned preset名"
};
```

### 画像アップロードの注意

Unsigned preset名はブラウザのコードから見えるため、知っている人がアップロードを試せます。プリセットで形式や保存先を制限し、Cloudinaryの利用量を定期的に確認してください。アプリ側では送信前に画像を圧縮し、最大5枚に制限しますが、ブラウザ側の制限は改変できるため、強い不正防止が必要な公開サービスにはサーバー側の署名APIが必要です。

---

# 3. GitHub側の設定・ZIPの置き方

1. GitHubで新しいリポジトリを作成します（例：`soundwich`）。
2. GitHub FreeでGitHub Pagesを使う場合は、通常はリポジトリをPublicにします。
3. このZIPを解凍します。
4. ZIP内のファイルを、リポジトリの一番上（root）へすべて置きます。
   - `index.html` がリポジトリ直下にあることを確認します。
   - `app.js`、`styles.css`、`firebase-config.js`、`firebase-bootstrap.js` も同じ階層です。
5. GitHubで **Settings → Pages** を開きます。
6. Build and deploymentのSourceを **Deploy from a branch** にします。
7. Branchを `main`、Folderを `/(root)` にしてSaveします。
8. 公開が完了すると、`https://GitHubユーザー名.github.io/リポジトリ名/` の形式でアクセスできます。
9. そのホスト名（`GitHubユーザー名.github.io`）を、Firebase AuthenticationのAuthorized domainsにも追加します。

## ローカルで確認する場合

`file://` で直接開くのではなく、ローカルWebサーバーを使います。Pythonが入っているPCならプロジェクトフォルダで次を実行します。

```bash
python -m http.server 8000
```

ブラウザで `http://localhost:8000/` を開きます。Firebase AuthenticationのAuthorized domainsに `localhost` が登録されている必要があります。

---

# 4. 動作する機能

- Googleログイン・ログアウト
- Firebase UIDとは別の、画面で共有する公開ユーザーID（`sw-...`）の自動発行
- 公開ユーザーIDでの招待と、トークIDでのルーム参加
- Firestoreでルーム、メンバー、コメントをリアルタイム同期
- テキストコメント、返信、リンク表示、長文折りたたみ
- 画像（最大5枚）の圧縮・Cloudinaryアップロード・拡大表示
- いいね数、参加人数、コメント数の表示
- 投票の確定・再投票・締め切り
- アラームの作成・完了
- プロフィール名・自己紹介・アイコンの変更
- ピン止め、テーマ設定
- 画面幅に応じたPC/スマホレイアウトの自動切替（手動デバッグ切替ボタンは削除）

## ユーザーIDとルームID

- ユーザーIDは、初回Googleログイン時にFirebase UIDから公開用ID（`sw-...`）を作成します。招待時には `publicUsers` で検索し、内部のFirebase UIDへ対応付けます。
- ルームIDはFirestoreのドキュメントIDです。招待や参加に使う短いIDは別に `talkId`（`sw-xxxx`）として発行し、`roomTalkIds` で検索します。
- Firebase UIDそのものやGoogleメールアドレスは、招待用IDとして表示しません。

## カウント

参加人数はルームのmembersサブコレクション、コメント数はルームドキュメントのカウンターを使います。コメント追加時にFirestoreバッチでカウントを更新します。画面はリアルタイム購読で人数・コメント数を反映します。いいね数・投票数もFirestore内のデータから反映されます。

---

# 5. 無料枠について

Firebase SparkのCloud Firestore無料枠は、標準エディションで概ね次の範囲です（Firebase公式料金・クォータは変更される可能性があるため、運用前に再確認してください）。

- 保存データ：1 GiB
- 読み取り：50,000回/日
- 書き込み：20,000回/日
- 削除：20,000回/日
- 送信データ：10 GiB/月

上限を超えると、Sparkでは該当サービスが次の利用期間まで停止される場合があります。特にチャットは参加者・投稿数に応じて読み書きが増えるので、Firebase ConsoleのUsageを確認してください。

Cloudinary無料プランは25クレジット/月です。GitHub Pagesは静的ファイルの配信に使います。GitHub Pagesの利用規約・制限にも従ってください。

---

# 6. 最初の動作確認

1. FirebaseのGoogleログインとFirestoreを有効にし、Firestoreルールを公開します。
2. CloudinaryのUnsigned presetを作り、`firebase-config.js` を埋めます。
3. GitHub Pagesへファイルを配置して公開します。
4. Googleログインします。
5. 「＋」→「新しく作る」でルームを作成します。
6. ルーム内のIDを別のアカウントへ共有し、2つ目のアカウントで「トークIDで入る」から参加します。
7. 片方からコメント・画像を送信し、もう片方にリアルタイムで届くことを確認します。
8. プロフィールから公開ユーザーIDを共有し、招待フォームで相手を追加します。

## 既存のサンプルデータについて

元の `app.js` に入っていた `user_01` やサンプルルーム・サンプルコメントは、実際のGoogleアカウントに対応していない固定テストデータのため、共有DBへ移行せず、ログイン後は新しいFirestoreデータで開始します。テーマ色は端末の設定として引き継ぎます。
