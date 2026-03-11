 
FROM node:20-alpine
 
RUN corepack enable && corepack prepare pnpm@10.23.0 --activate

WORKDIR /app
 
COPY package.json pnpm-lock.yaml* ./
COPY prisma ./prisma/

RUN pnpm install --frozen-lockfile || pnpm install

COPY . .
 
ENV DATABASE_URL="postgresql://localhost:5433/"
RUN pnpm exec prisma generate
 
EXPOSE 5000
 
CMD ["node", "server.js"]
