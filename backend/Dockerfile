FROM node:20-alpine

WORKDIR /app

# Install dependencies first (better layer caching)
COPY package*.json ./
RUN npm ci

# Copy prisma schema + Prisma 7 config, then generate client
COPY prisma ./prisma
COPY prisma.config.ts ./
RUN npx prisma generate

# Copy source code
COPY . .

EXPOSE 4000

# Dev: use ts-node-dev with hot reload
CMD ["npm", "run", "dev"]
