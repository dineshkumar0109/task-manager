FROM node:20-alpine
WORKDIR /app

COPY package.json package-lock.json* ./
COPY backend/package.json backend/tsconfig.json backend/prisma ./backend/
COPY frontend/package.json frontend/tsconfig.json frontend/tsconfig.node.json frontend/vite.config.ts ./frontend/

RUN npm install

COPY . .
RUN npm run build

ENV PORT=4000
EXPOSE 4000
WORKDIR /app/backend
CMD ["npm", "run", "start"]
