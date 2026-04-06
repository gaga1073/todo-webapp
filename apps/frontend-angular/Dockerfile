FROM node:20-alpine AS base
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app

# Copy workspace manifest files
COPY package.json pnpm-workspace.yaml ./
COPY apps/frontend-angular/package.json ./apps/frontend-angular/

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source
COPY apps/frontend-angular ./apps/frontend-angular

WORKDIR /app/apps/frontend-angular

EXPOSE 4200

CMD ["pnpm", "run", "start", "--", "--host", "0.0.0.0", "--poll", "1000"]
