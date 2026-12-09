# soundwich — データベース連携・バックエンド実装仕様書（Claude引き継ぎ用）

このドキュメントは、現在のフロントエンドUI（`index.html` / `styles.css` / `app.js`）にバックエンド・データベース（PostgreSQL / Supabase / Firebase / Prisma 等）を接続するための仕様書です。  
現在すべてのデータとUI設定は `localStorage`（キー: `soundwich_ui_state_v10`）に保存されており、これらをDB＋認証＋リアルタイム同期へ置き換えることを想定しています。

---

## 1. 画面・コンポーネントと組み込み済み機能一覧

フロントエンド側は以下のUI仕様がすでに実装済みです。DB化時もこれらの挙動・制約を崩さないように設計してください。

1. **ユーザー設定・プロフィール**
   - テーマカラー選択（5種類の4色パレット：`themePalette`）
   - 画面表示モード（`auto` / `pc` / `mobile`）
   - 自分のユーザーIDコピー機能・名前/一言/アイコン色/アップロード画像
2. **トークルーム一覧・ピン止め・作成/参加**
   - `pinned: true` のルームを一覧の上部に固定表示
   - `+` ボタンから「新しく作る」または「トークID（`talkId`）で入る」を選択可能
   - 選択中ルームカードの枠線は、ルーム背景（単色・上下グラデーション・アップロード画像）から抽出して濃くした色（`--selected-ring-color`）を自動適用
3. **チャット・URLリンク・引用返信・既読・いいね・画像送信**
   - 空白文字・ゼロ幅スペースのみのメッセージは送信不可＆いいね不可
   - メッセージ内のURLは自動的に青色のクリック可能リンク（`target="_blank" rel="noopener noreferrer"`）として描画
   - 140文字以上の長文メッセージは折りたたみ表示（「続きを読む」／「折りたたむ」）に対応
   - **画像圧縮＆複数送信**: クライアント側（Canvas 最大1280px・圧縮）で自動軽量化し、1メッセージあたり最大5枚まで同時送信・ギャラリー表示が可能
   - スマホ表示時はコメント長押しで「いいね」「返信」「コピー」メニューを表示（小見出し・アラームバーは Liquid Glass 表示、`visualViewport` でキーボード上にComposer追従）
   - **既読まとめ表示**: `readBy` が4人以上になった場合、先頭3人のアイコン＋`その他 ◯人` ボタンへ集約し、タップで全員一覧を展開
4. **投票機能（確定するまで非表示ルール）**
   - 投票メッセージ内の各選択肢は、ユーザーが **「決定」ボタンを押すまで** 票数・割合バー・合計票数を非表示にする
   - 確定後は「選び直す」や「投票を締め切る」が可能
5. **ユーザーID招待**
   - ユーザーID（例: `user_02`）を指定してルームへメンバーを招待・重複チェックあり
6. **アラーム機能**
   - メッセージ本文の日時＋やること自動解析（URL内の数字・不正日付は除外）、またはコンポーザーのアラームフォームから追加
   - チャット最上部に直近1件のみ表示し、タップで他アラームをアコーディオン展開＋「完了」操作が可能
7. **ロード画面（組み込み済み）**
   - `index.html` 内の `#appLoader`（および単体確認用 `loader.html`）に SANDWICH 三角形アニメーションのロード画面を実装済み（現在は `hidden`）
   - `window.SoundwichLoader.show()` / `window.SoundwichLoader.hide()` でDB初期読込中やルーム切替中のローディング表示をすぐ有効化可能

---

## 2. データモデル（現在のJS State ↔ 推奨DBテーブル）

### 2.1 `users` テーブル（ユーザー＆個人設定）
| カラム名 | 型 | 制約 | 対応するフロントエンド項目 |
| --- | --- | --- | --- |
| `id` | `text` / `uuid` | PK, Unique | `profile.id`（表示用 `user_01` 等の公開IDを別カラム `public_user_id` にしても可） |
| `name` | `text` | NOT NULL | `profile.name` |
| `bio` | `text` | DEFAULT `''` | `profile.bio` |
| `avatar_color` | `text` | NOT NULL | `profile.avatarColor` |
| `avatar_image` | `text` | NULL可 (Storage URL等) | `profile.avatarImage` |
| `theme_palette` | `text` | DEFAULT `'calm-slate'` | `state.themePalette` |
| `device_mode` | `text` | DEFAULT `'auto'` | `state.deviceMode` |
| `created_at` | `timestamptz` | DEFAULT `now()` | — |

---

### 2.2 `rooms` テーブル（トークルーム）
| カラム名 | 型 | 制約 | 対応するフロントエンド項目 |
| --- | --- | --- | --- |
| `id` | `text` / `uuid` | PK | `room.id` |
| `talk_id` | `text` | UNIQUE, NOT NULL, Index | `room.talkId`（ルーム参加・検索用の短いID） |
| `name` | `text` | NOT NULL | `room.name` |
| `bg_image` | `text` | NOT NULL | `room.bgImage`（CSS単色 / グラデーション文字列 / 画像URL） |
| `created_by` | `text` | FK -> `users.id` | 作成者 |
| `created_at` | `timestamptz` | DEFAULT `now()` | — |

---

### 2.3 `room_members` テーブル（参加・招待・ユーザーごとのピン止め）
※ピン止め状態（`pinned`）と未読既読管理は**ユーザーごと**に持つのが自然なため、中間テーブルで管理します。

| カラム名 | 型 | 制約 | 対応するフロントエンド項目 |
| --- | --- | --- | --- |
| `room_id` | `text` | PK, FK -> `rooms.id` (ON DELETE CASCADE) | `room.id` |
| `user_id` | `text` | PK, FK -> `users.id` (ON DELETE CASCADE) | `room.members[].id` |
| `pinned` | `boolean` | DEFAULT `false` | `room.pinned` |
| `joined_at` | `timestamptz` | DEFAULT `now()` | 参加日時 |

※ `room.memberCount` は `COUNT(room_members.user_id)` から算出してください。

---

### 2.4 `messages` テーブル（テキスト・画像・投票・システム通知）
| カラム名 | 型 | 制約 | 対応するフロントエンド項目 |
| --- | --- | --- | --- |
| `id` | `text` / `uuid` | PK | `msg.id` |
| `room_id` | `text` | FK -> `rooms.id`, Index | `msg.roomId` |
| `sender_id` | `text` | FK -> `users.id` (systemはNULL可) | `msg.senderId` |
| `type` | `text` | `'text' \| 'image' \| 'poll' \| 'system'` | `msg.type` |
| `text` | `text` | DEFAULT `''` | `msg.text`（空白のみはDB/API側でもバリデーション拒否推奨） |
| `image_url` | `text` | NULL可 | `msg.image`（互換用の先頭画像） |
| `image_urls` | `jsonb` | DEFAULT `'[]'` | `msg.images`（最大5枚の画像URL配列。実運用ではオブジェクトストレージURLを保存推奨） |
| `reply_to_id` | `text` | FK -> `messages.id` NULL可 | `msg.replyTo.id` |
| `created_at` | `timestamptz` | DEFAULT `now()`, Index | `msg.createdAt`（表示は `HH:mm` 等に整形） |

---

### 2.5 `message_likes` / `message_reads` テーブル（いいね・既読）
- **`message_likes`**: `(message_id, user_id)` 複合PK、`created_at`
  - フロント期待形式: `msg.likes` = いいねした `user_id` の配列（または件数＋自分フラグ）
- **`message_reads`**: `(message_id, user_id)` 複合PK、`read_at`
  - フロント期待形式: `msg.readBy` = 既読したユーザー情報の配列（`{ id, name, initial, color }` または `user_id`）。送信者本人は除外し、4人以上の場合は先頭3件＋「その他 ◯人」として自動表示されます。

---

### 2.6 `polls` / `poll_options` / `poll_votes` テーブル（投票）
| テーブル | 主なカラム | 備考 |
| --- | --- | --- |
| `polls` | `id`, `message_id` (UNIQUE FK), `question`, `allow_multiple`, `is_closed` | メッセージに1対1で紐付け |
| `poll_options` | `id`, `poll_id` (FK), `label`, `sort_order` | 選択肢（2〜6個） |
| `poll_votes` | `poll_id`, `option_id`, `user_id` (複合PK / 確定時にのみInsert) | **重要**: `「決定」` 押下時のみDBへ確定保存すること |

> **セキュリティ / UX上の重要ポイント**:  
> まだ確定投票していないユーザーへのレスポンスでは、`is_closed === false` かつ自分の投票が存在しない場合、API側でも集計値（`voterIds` / 得票数）を伏せるか、フロント側ロジック（`showResults`）と整合させてください。

---

### 2.7 `alarms` テーブル（チャット内アラーム・リマインダー）
| カラム名 | 型 | 制約 | 対応するフロントエンド項目 |
| --- | --- | --- | --- |
| `id` | `text` / `uuid` | PK | `alarm.id` |
| `room_id` | `text` | FK -> `rooms.id`, Index | `alarmsByRoom[roomId]` |
| `message_id` | `text` | FK -> `messages.id` NULL可 | `alarm.messageId` |
| `target_time` | `timestamptz` | NOT NULL, Index | `alarm.targetTimeMs`（Unix msへ変換） |
| `title` | `text` | NOT NULL | `alarm.title` |
| `is_completed` | `boolean` | DEFAULT `false` | 完了押下で `true`（または削除） |
| `created_by` | `text` | FK -> `users.id` | 作成者 |

---

## 3. DB接続時の置き換えポイント（`app.js` 内）

1. **起動時のローディング表示**
   - 初期化処理の最初で `window.SoundwichLoader.show()` を呼び、認証確認とルーム一覧＋初期ルームのメッセージ取得が完了したら `window.SoundwichLoader.hide()` を呼ぶ。
2. **`loadState()` / `saveState()` の置き換え**
   - `createDefaultState()` のモックデータ投入を廃止し、ログインユーザー情報・参加ルーム一覧・選択中ルームのメッセージ/アラームを取得して `state` を構築する。
3. **各アクションのAPI / リアルタイム送信化**
   - `sendMessage()` → メッセージPOST（テキストに日時があればアラームも同時INSERT）
   - `toggleLike()` → `message_likes` のトグルAPI
   - `confirmPollVote()` / `closePoll()` → `poll_votes` 確定更新API
   - `toggleRoomPin()` → `room_members.pinned` 更新API
   - ルーム作成・`talkId` 参加・ユーザーID招待フォーム → 各POST API＋エラーメッセージを既存 `.field-error` へ表示
   - アラーム「完了」ボタン → `alarms.is_completed = true`（またはDELETE）API
   - メッセージ表示時 → 未読分を一括既読（`message_reads` UPSERT）
4. **画像アップロード**
   - ルーム背景・プロフィールアイコン・送信画像は現在 `FileReader` で Base64 DataURL 化していますが、DB接続時は画像アップロードAPI（S3 / Cloudflare R2 / Supabase Storage 等）でURLを取得して保存してください。
