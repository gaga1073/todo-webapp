# アーキテクチャ方針

## モノレポ構成

```
todo-webapp/
├── apps/
│   ├── frontend-angular/   # Angular SPA
│   └── backend-nest/       # NestJS REST API
├── packages/
│   └── db/                 # Prisma schema & migrations (共通DB層)
├── infra/
│   └── compose.yml         # Docker Compose (開発用)
├── docs/
├── .env.example
├── package.json
└── pnpm-workspace.yaml
```

## 設計方針

- **pnpm workspaces** でモノレポ管理
- **Node/TypeScript** に統一
- **PostgreSQL** を共通DBとして使用
- **Prisma** を `packages/db` で一元管理 — 複数バックエンドが同じスキーマを共有できる
- フロント・バックは **1つずつ起動** (Docker profilesで切替)
- APIのベースURL: `http://localhost:3000` (Angular の `environment.ts` で管理)

## バックエンドを差し替えるときの手順

1. `apps/backend-<fw>/` に新しいバックエンドを追加
2. `infra/compose.yml` に新しいサービスを追加 (profile: `be-<fw>`)
3. ポートは常に **3000** に固定 (同時起動しないため)
4. `packages/db` の Prisma client を依存に追加

## フロントエンドを差し替えるときの手順

1. `apps/frontend-<fw>/` に新しいフロントエンドを追加
2. `infra/compose.yml` に新しいサービスを追加 (profile: `fe-<fw>`)
3. API base URL は環境変数で `http://localhost:3000` に固定

## 将来追加の可能性

- `apps/backend-express/` (Express)
- `apps/backend-fastify/` (Fastify)
- `apps/frontend-react/` (React + Vite)
- `apps/frontend-vue/` (Vue + Vite)
- `packages/shared/` (DTO型・zod schema の共有)
