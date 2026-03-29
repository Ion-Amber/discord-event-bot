# Discord Event Bot

Discord の Slash Command から、Google スプレッドシートの `events` シートを登録・修正・削除する bot です。

## コマンド
- 表示名: 企画登録 / 内部名: `event-register`
- 表示名: 企画修正 / 内部名: `event-edit`
- 表示名: 企画削除 / 内部名: `event-delete`

## 事前準備
1. Discord Developer Portal で Bot を作る
2. Bot をテスト用サーバーに招待する
3. `.env.example` をコピーして `.env` を作る
4. 必要な値を `.env` に入れる

## 使い方
### 1. 依存関係を入れる
```bash
npm install
```

### 2. コマンドを Discord に登録する
```bash
npm run deploy
```

### 3. Bot を起動する
```bash
npm start
```

## .env に入れるもの
- `DISCORD_TOKEN`
- `APPLICATION_ID`
- `GUILD_ID`
- `APPS_SCRIPT_URL`
- `BOT_API_TOKEN`

## 補足
- `host` は Slash Command を実行した人の Discord 表示名を自動で入れます
- `sensitive` は Discord 側では「はい / いいえ」で見せても、Apps Script へは `TRUE / FALSE` を送ります
- 修正は項目指定型です
