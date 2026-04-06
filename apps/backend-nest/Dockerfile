FROM node:20-alpine AS base
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app

# Copy workspace manifest files
COPY package.json pnpm-workspace.yaml ./
COPY apps/backend-nest/package.json ./apps/backend-nest/
COPY packages/db/package.json ./packages/db/

# Install all workspace dependencies
RUN pnpm install --frozen-lockfile

# Copy source
COPY apps/backend-nest ./apps/backend-nest
COPY packages/db ./packages/db

# Generate Prisma client (schema path resolved via package.json "prisma" field)
RUN cd apps/backend-nest && pnpm run generate

WORKDIR /app/apps/backend-nest

EXPOSE 3000

CMD ["pnpm", "run", "start:dev"]
