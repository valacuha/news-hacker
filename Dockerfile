FROM node:20-alpine AS builder
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install --legacy-peer-deps
COPY client/ ./
RUN npm run build

FROM node:20-alpine
WORKDIR /app/server
COPY server/package*.json ./
RUN npm install --production
COPY server/ ./
COPY --from=builder /app/client/build ../client/build

ENV PORT=3000
EXPOSE 3000
CMD ["node", "index.js"]
