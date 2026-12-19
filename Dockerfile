# syntax=docker/dockerfile:1
FROM node:22-alpine AS builder
WORKDIR /app

# 本机 lock 依赖 legacy-peer-deps（见 .npmrc），容器需保持一致否则 npm ci 报 EUSAGE
COPY .npmrc package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm \
    npm ci --registry=https://registry.npmmirror.com

COPY . .
RUN npm run build


FROM nginx:1.27-alpine
COPY ./docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
