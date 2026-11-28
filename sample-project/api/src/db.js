import pg from 'pg'

// อ่านค่าการเชื่อมต่อจาก environment variables (มาจาก docker compose)
export const pool = new pg.Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'harbor',
})
