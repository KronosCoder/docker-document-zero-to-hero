# ---------- Stage 1: build ----------
FROM node:24-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# ---------- Stage 2: serve ด้วย Nginx ----------
FROM nginx:1.28-alpine

# config ของ Nginx: serve React + ส่ง /api ไปให้ backend
COPY nginx.conf /etc/nginx/conf.d/default.conf

# เอาเฉพาะไฟล์ที่ build เสร็จแล้วมาจาก stage แรก
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
