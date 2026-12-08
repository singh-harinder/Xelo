FROM node:24-alpine
WORKDIR /app

# Enable pnpm via Corepack
RUN corepack enable

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .

# Generate Prisma Client before building Next.js
RUN pnpm exec prisma generate
RUN pnpm run build

EXPOSE 3000
CMD ["pnpm", "start"]
