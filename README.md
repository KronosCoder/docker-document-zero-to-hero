# Docker Zero to Hero

เว็บ document สอน Docker ตั้งแต่ศูนย์จน Deploy โปรเจกต์ React จริง (Vite + React, แยก module ละไฟล์)

## รันเว็บ document

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # build เป็นไฟล์ static ใน dist/
```

## โครงสร้าง

| Path | คืออะไร |
|---|---|
| `src/modules/mXX-*.jsx` | บทเรียน 1 ไฟล์ต่อ 1 บท (export `meta`, `quiz`, และ default component) โหลดอัตโนมัติด้วย `import.meta.glob` |
| `src/modules/parts.js` | ชื่อ 5 ภาคของคอร์ส |
| `src/components/` | CodeBlock, Callout, Quiz, Figure, Toc, RouteMap (sidebar), Whale (mascot) |
| `src/diagrams/` | SVG diagram ทั้งหมด (สีมาจาก CSS variables จึงสลับ light/dark ได้) |
| `src/styles/tokens.css` | สีและ font ของทั้งสองธีม |
| `public/images/` | รูปถ่ายจาก Wikimedia Commons (เครดิตอยู่ใน `src/data/credits.js`) |
| `sample-project/` | โปรเจกต์ตัวอย่าง Harbor Notes (React + Express + PostgreSQL + Dockerfile + compose + GitHub Actions) |

โค้ดใน `sample-project/` ถูก import เข้าบทเรียนตรงๆ ด้วย `?raw` ดังนั้นสิ่งที่เห็นในเว็บคือไฟล์จริงเสมอ

## เพิ่มบทเรียนใหม่

สร้างไฟล์ `src/modules/m19-ชื่อบท.jsx` ตามรูปแบบเดียวกับไฟล์อื่น ระบบจะเพิ่มเข้า sidebar ให้อัตโนมัติ

## รันโปรเจกต์ตัวอย่าง

```bash
cd sample-project
cp .env.example .env
docker compose up --build   # http://localhost:5173
```
