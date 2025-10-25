# イベント待ち時間確認 Web アプリ

Vue 3で構築されたイベントの待ち時間を確認できるWebアプリケーションです。

## 機能

- UUIDを使用したグループ情報の取得
- デジタル整理券番号の表示
- リアルタイムの待ち時間表示
- 入場可能番号の確認
- ステータスに応じた表示（待機中/呼び出し済み/入場済み/完了）
- 待ち組数の表示
- レスポンシブデザイン対応
- 実際のAPI (`https://kdixync-prod.workers.dev`) に接続

## セットアップ

### 依存関係のインストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

アプリケーションは `http://localhost:3000` で起動します。

### プロダクションビルド

```bash
npm run build
```

## 使用方法

このアプリは、スタッフが発行したQRコードからアクセスすることを前定しています。

1. スタッフからQRコードを受け取る
2. QRコードをスキャンして待ち時間確認ページにアクセス
3. イベントの待ち時間情報を確認
4. 🔄更新ボタンで最新情報を取得

### アクセス方法

`http://localhost:5173/{group_id}` のフォーマットでアクセスします。

- `{group_id}`: グループのUUID（QRコードに含まれる）

**注意**: ルートURL (`/`) にアクセスした場合は、QRコードからアクセスするよう促すエラーページが表示されます。

## 技術スタック

- Vue 3
- Vue Router 4
- Vite
- JavaScript (ES6+)

## プロジェクト構成

```
src/
├── api/
│   ├── api.js             # 実際のAPI実装
│   └── mockApi.js         # モックAPI（開発用・非使用）
├── components/
│   ├── ErrorPage.vue      # エラーページ（ルートアクセス時）
│   └── WaitingPage.vue    # 待ち時間表示ページ（メイン）
├── App.vue                # ルートコンポーネント
└── main.js                # エントリーポイント
```

## API

本アプリケーションは `https://kdixync-prod.workers.dev/api/v1/public/wait-status` APIと接続しています。

### エンドポイント

#### グループ別待ち情報取得

```http
GET /api/v1/public/wait-status/{group_id}
```

レスポンス例：
```json
{
  "success": true,
  "data": {
    "group_name": "田中グループ",
    "your_number": 1005,
    "current_calling": 1003,
    "queue_position": 2,
    "estimated_wait_minutes": 10,
    "status": "waiting",
    "status_display": "待機中"
  }
}
```

### ステータス一覧

| status | status_display | 表示内容 |
|--------|---------------|---------|
| `registered` | 登録済み | 待機中バナー |
| `waiting` | 待機中 | 待機中バナー（待ち組数表示） |
| `called` | 呼び出し済み | 入場可能バナー（緑） |
| `entered` | 入場済み | 入場済みバナー（青） |
| `completed` | 完了 | 体験完了バナー（青） |
| `exited` | 退場済み | 体験完了バナー（青） |

詳細は `docs/PUBLIC_WAIT_STATUS_API copy.md` を参照してください。