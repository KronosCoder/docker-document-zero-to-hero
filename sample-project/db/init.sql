-- ไฟล์นี้จะถูกรันอัตโนมัติ "ครั้งแรก" ที่ volume ของ Postgres ยังว่าง
CREATE TABLE IF NOT EXISTS todos (
  id         SERIAL PRIMARY KEY,
  title      TEXT NOT NULL,
  done       BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO todos (title) VALUES
  ('เรียน Docker บทที่ 1'),
  ('เขียน Dockerfile แรก'),
  ('Deploy ขึ้น VPS');
