import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock.jsx'
import Callout from '../components/Callout.jsx'
import Toc from '../components/Toc.jsx'

const groups = [
  {
    id: 'containers',
    title: 'Containers',
    code: `docker run -d --name web -p 8080:80 nginx:1.28-alpine   # สร้าง + รัน
docker ps                    # ที่รันอยู่
docker ps -a                 # ทั้งหมด
docker logs -f web           # ดู log แบบ real-time
docker exec -it web sh       # เข้าไปข้างใน
docker stop web              # หยุด
docker start web             # รันต่อ
docker rm -f web             # ลบ (บังคับ)
docker stats                 # CPU / RAM แบบ real-time`,
  },
  {
    id: 'images',
    title: 'Images',
    code: `docker build -t my-app .                 # build จาก Dockerfile ในโฟลเดอร์นี้
docker build -f Dockerfile.dev -t my-app-dev .
docker images                            # ดูทั้งหมด
docker history my-app                    # ดู layers
docker tag my-app ghcr.io/me/my-app:1.0.0
docker push ghcr.io/me/my-app:1.0.0
docker pull postgres:17-alpine
docker rmi my-app                        # ลบ`,
  },
  {
    id: 'volumes-networks',
    title: 'Volumes & Networks',
    code: `docker volume ls
docker volume create pgdata
docker volume inspect pgdata
docker volume rm pgdata                  # ข้อมูลหายถาวร

docker network ls
docker network create my-net
docker network inspect my-net`,
  },
  {
    id: 'compose',
    title: 'Docker Compose',
    code: `docker compose up -d                 # รันทั้งระบบเบื้องหลัง
docker compose up -d --build         # build ใหม่แล้วรัน
docker compose ps                    # สถานะ
docker compose logs -f api           # log ของ service เดียว
docker compose exec db psql -U postgres -d harbor
docker compose restart api
docker compose config                # ดูไฟล์หลังแทนค่า .env
docker compose down                  # หยุด + ลบ container (เก็บ volume)
docker compose down -v               # ลบ volume ด้วย (ข้อมูลหาย!)
docker compose -f docker-compose.prod.yml up -d`,
  },
  {
    id: 'cleanup',
    title: 'ทำความสะอาด',
    code: `docker system df                 # ดูว่าใช้พื้นที่ไปเท่าไหร่
docker container prune           # ลบ container ที่หยุดแล้ว
docker image prune               # ลบ image ที่ไม่มีชื่อ
docker image prune -a            # ลบ image ที่ไม่มี container ใช้
docker builder prune             # ลบ build cache`,
  },
]

const problems = [
  {
    err: 'Is the docker daemon running?',
    fix: 'เปิด Docker Desktop (Windows/Mac) หรือ sudo systemctl start docker (Linux)',
  },
  {
    err: 'port is already allocated',
    fix: 'มีโปรแกรมใช้ port ฝั่ง host อยู่แล้ว เปลี่ยนเป็น -p 8081:80 หรือหยุดตัวที่ชน',
  },
  {
    err: 'เปิด localhost แล้ว This site can\'t be reached',
    fix: 'ลืม -p หรือแอปใน container listen ที่ 127.0.0.1 ต้องเป็น 0.0.0.0 (Vite ใช้ --host 0.0.0.0)',
  },
  {
    err: 'ECONNREFUSED 127.0.0.1:5432',
    fix: 'ใน container ห้ามใช้ localhost ต่อ database ใช้ชื่อ service เช่น DB_HOST=db',
  },
  {
    err: 'Cannot find module ... (หลังเพิ่ม package)',
    fix: 'docker compose up -d --build (ถ้ายังไม่หาย เติม --renew-anon-volumes)',
  },
  {
    err: 'React Router: refresh แล้ว 404',
    fix: 'nginx.conf ต้องมี try_files $uri $uri/ /index.html;',
  },
  {
    err: 'host not found in upstream "api"',
    fix: 'Nginx หา container api ไม่เจอ รันผ่าน compose ให้อยู่ network เดียวกัน และ api ต้องรันอยู่',
  },
  {
    err: 'แก้ init.sql แล้วตารางไม่เปลี่ยน',
    fix: 'init script รันแค่ตอน volume ว่าง ใช้ docker compose down -v แล้ว up ใหม่ (ข้อมูลหาย)',
  },
  {
    err: 'exec format error',
    fix: 'image คนละ CPU architecture (arm64 vs amd64) build ด้วย --platform linux/amd64',
  },
  {
    err: 'denied: permission_denied (ตอน push/pull GHCR)',
    fix: 'ยังไม่ login หรือ token ไม่มีสิทธิ์ write:packages / read:packages และชื่อ image ต้องเป็นตัวพิมพ์เล็ก',
  },
  {
    err: 'Hot reload ไม่ทำงานบน Windows',
    fix: 'ตั้ง server.watch.usePolling: true ใน vite.config.js หรือย้ายโปรเจกต์ไปไว้ใน WSL',
  },
  {
    err: 'ดิสก์เต็ม (no space left on device)',
    fix: 'docker system df แล้ว prune image / builder cache ที่ไม่ใช้',
  },
]

export default function Cheatsheet() {
  return (
    <div className="page page-module">
      <article className="article">
        <header className="mod-head">
          <h1>
            <span className="mod-title">Cheatsheet & Troubleshooting</span>
          </h1>
          <p className="lead">
            รวมคำสั่งที่ใช้บ่อยและ error ที่เจอบ่อย เปิดทิ้งไว้ข้าง terminal ได้เลย กด Copy แล้ววางใช้ได้ทันที
          </p>
        </header>

        <div className="prose">
          {groups.map((g) => (
            <section key={g.id}>
              <h2 id={g.id}>{g.title}</h2>
              <CodeBlock code={g.code} title={g.title} lang="bash" />
            </section>
          ))}

          <h2 id="troubleshooting">Troubleshooting</h2>
          <p>เจอ error แล้วไม่ต้องตกใจ หาข้อความที่คล้ายกันในตารางนี้ก่อน</p>
          <dl className="trouble">
            {problems.map((p) => (
              <div key={p.err} className="trouble-row">
                <dt>
                  <code>{p.err}</code>
                </dt>
                <dd>{p.fix}</dd>
              </div>
            ))}
          </dl>

          <Callout kind="tip">
            <p>
              3 คำสั่งที่ช่วยดีบักได้เกือบทุกเรื่อง: <code>docker compose ps</code> (ใครตาย),{' '}
              <code>docker compose logs service</code> (ตายเพราะอะไร) และ <code>docker compose exec service sh</code>{' '}
              (เข้าไปดูเอง) ถ้ายังไม่หาย ลองย้อนไปอ่าน <Link to="/m/dev-workflow">บทที่ 14</Link>
            </p>
          </Callout>
        </div>
      </article>
      <aside className="toc-col">
        <Toc deps="cheatsheet" />
      </aside>
    </div>
  )
}
