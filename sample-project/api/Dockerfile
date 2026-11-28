FROM node:24-alpine

# production mode
ENV NODE_ENV=production

WORKDIR /app

# copy แค่ไฟล์ package ก่อน เพื่อใช้ layer cache
COPY package*.json ./
RUN npm ci --omit=dev

COPY src ./src

# ไม่รันด้วย root ใช้ user "node" ที่มากับ image
USER node

EXPOSE 3000

# ให้ Docker คอยเช็คว่า API ยังตอบได้
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:3000/api/health || exit 1

CMD ["node", "src/index.js"]
