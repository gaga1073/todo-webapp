# todo-webapp

学習用 Todo アプリのモノレポ。**Angular（フロント） + NestJS（バックエンド）** を最初の学習対象とし、将来的に複数のJSフレームワークを `apps/` に追加できる骨格になっています。

## ディレクトリ構成

```
todo-webapp/
├── apps/
│   ├── frontend-angular/   # Angular SPA (port 4200)
│   └── backend-nest/       # NestJS REST API (port 3000)
├── packages/
│   └── db/                 # Prisma schema & migrations
├── infra/
│   └── compose.yml         # Docker Compose (開発用)
├── docs/
│   └── architecture.md     # 方針メモ
├── .env.example            # 環境変数テンプレート
├── package.json
└── pnpm-workspace.yaml
```

## 必要なツール

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) または Docker + Docker Compose v2
- ローカルへの Node/pnpm インストールは任意（Docker があれば不要）

## セットアップ

### 1. 環境変数ファイルを作成

```bash
cp .env.example .env
```

デフォルト値のままで動作します。変更が必要な場合のみ `.env` を編集してください。

---

## 起動手順

### 2. DB（PostgreSQL）を起動

```bash
docker compose -f infra/compose.yml up -d postgres
```

### 3. Prisma マイグレーションを実行

```bash
docker compose -f infra/compose.yml --profile migrate run --rm migrate
```

> **補足**: 初回は必ず実行してください。`packages/db/prisma/schema.prisma` の変更後も再実行が必要です。

### 4. NestJS バックエンドを起動

```bash
docker compose -f infra/compose.yml --profile be-nest up
```

動作確認:

```bash
curl http://localhost:3000/health
# => {"status":"ok","timestamp":"..."}
```

Todo API:

```
GET    http://localhost:3000/todos
POST   http://localhost:3000/todos      body: {"title":"買い物"}
PATCH  http://localhost:3000/todos/:id  body: {"completed":true}
DELETE http://localhost:3000/todos/:id
```

### 5. Angular フロントエンドを起動

別ターミナルで:

```bash
docker compose -f infra/compose.yml --profile fe-angular up
```

ブラウザで [http://localhost:4200](http://localhost:4200) を開くと、バックエンドの `/health` の結果が表示されます。

---

## Prisma Studio（DB GUI）

```bash
# packages/db でローカル実行する場合 (ローカルに pnpm が必要)
cd packages/db
DATABASE_URL=postgresql://todo_user:todo_password@localhost:5432/todo_db pnpm studio
```

---

## ローカルでの開発（Docker なしの場合）

Node.js ≥20 と pnpm ≥9 がインストールされていれば、ローカルでも開発できます。

```bash
# 依存インストール
pnpm install

# NestJS 起動
cd apps/backend-nest
DATABASE_URL=postgresql://todo_user:todo_password@localhost:5432/todo_db pnpm start:dev

# Angular 起動（別ターミナル）
cd apps/frontend-angular
pnpm start
```

---

## よくあるトラブル

### ポート競合

| ポート | サービス |
|--------|----------|
| 5432 | PostgreSQL |
| 3000 | NestJS |
| 4200 | Angular |

ポートが使用中の場合は `.env` で `POSTGRES_PORT` 等を変更するか、競合しているプロセスを停止してください。

### 初回マイグレーションが失敗する

PostgreSQL の起動完了を待ってからマイグレーションを実行してください:

```bash
docker compose -f infra/compose.yml up -d postgres
# postgres の healthcheck が healthy になるまで待つ
docker compose -f infra/compose.yml ps

# その後 migrate
docker compose -f infra/compose.yml --profile migrate run --rm migrate
```

### コンテナ内でパッケージが見つからない

イメージを再ビルドしてください:

```bash
docker compose -f infra/compose.yml --profile be-nest build --no-cache
docker compose -f infra/compose.yml --profile fe-angular build --no-cache
```

### Angular が `http://localhost:3000` に繋がらない

NestJS コンテナが起動していることを確認し、`curl http://localhost:3000/health` で疎通を確認してください。

---

## 新しいフレームワークを追加するには

詳細は [docs/architecture.md](docs/architecture.md) を参照してください。
