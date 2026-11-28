import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Recap, Table } from '../components/Bits.jsx'

export const meta = {
  num: 14,
  slug: 'dev-workflow',
  part: 3,
  title: 'Dev Workflow ในชีวิตจริง',
  summary: 'hot reload, ติดตั้ง package ใหม่, แยก config dev/prod และแก้ปัญหาที่เจอบ่อย',
  minutes: 16,
}

export default function Content() {
  return (
    <>
      <h2 id="day">หนึ่งวันของ developer ที่ใช้ Docker</h2>
      <CodeBlock
        code={`# เช้า: เปิดระบบ
docker compose up -d
docker compose logs -f web api

# ...เขียนโค้ด แก้ไฟล์ใน frontend/src และ api/src ตามปกติ...

# เย็น: ปิดระบบ
docker compose down`}
      />
      <p>
        ระหว่างวันเราแก้โค้ดใน editor บนเครื่องเหมือนเดิมทุกอย่าง bind mount จะส่งไฟล์เข้า container
        แล้ว Vite (HMR) และ <code>node --watch</code> จะรีโหลดให้เอง
      </p>

      <h2 id="what-reloads">อะไรรีโหลดเอง อะไรต้องสั่งเอง</h2>
      <Table
        head={['สิ่งที่แก้', 'ต้องทำอะไร']}
        rows={[
          ['โค้ดใน frontend/src', 'ไม่ต้องทำอะไร: Vite HMR อัปเดตหน้าเว็บทันที'],
          ['โค้ดใน api/src', 'ไม่ต้องทำอะไร: node --watch restart API ให้'],
          ['docker-compose.yml หรือ .env', <code key="1">docker compose up -d</code>],
          ['package.json (เพิ่ม/ลบ package)', <code key="2">docker compose up -d --build</code>],
          ['Dockerfile', <code key="3">docker compose up -d --build</code>],
          ['db/init.sql', <span key="4">ต้องลบ volume: <code>docker compose down -v</code> แล้ว up ใหม่</span>],
        ]}
      />

      <h2 id="add-package">ติดตั้ง package ใหม่</h2>
      <p>
        เพราะ <code>node_modules</code> อยู่ใน container (ไม่ใช่บนเครื่อง) ให้ติดตั้งผ่าน container แล้ว rebuild
      </p>
      <CodeBlock
        code={`# 1. ติดตั้งใน container เพื่ออัปเดต package.json และ package-lock.json บนเครื่อง (ผ่าน bind mount)
docker compose exec web npm install react-router-dom

# 2. rebuild image ให้ node_modules ใน image ตรงกับ package.json ใหม่
docker compose up -d --build web`}
      />
      <Callout kind="note">
        <p>
          สำหรับ API เราไม่ได้ mount <code>package.json</code> เข้าไป (mount แค่ src) วิธีที่ง่ายที่สุดคือแก้
          <code>api/package.json</code> บนเครื่อง (หรือรัน <code>npm install ชื่อpackage --package-lock-only</code>{' '}
          ในโฟลเดอร์ api) แล้วสั่ง <code>docker compose up -d --build api</code>
        </p>
      </Callout>

      <h2 id="editor">ให้ VS Code รู้จัก package</h2>
      <p>
        ถ้า editor ฟ้องว่าหา module ไม่เจอ (เพราะไม่มี node_modules บนเครื่อง) รัน <code>npm install</code>{' '}
        บนเครื่องอีกรอบเพื่อให้ editor ใช้ทำ autocomplete ได้ ไม่กระทบ container เพราะเรามี{' '}
        <code>/app/node_modules</code> แยกไว้แล้ว
      </p>

      <h2 id="override">แยก config ด้วยหลายไฟล์</h2>
      <p>โปรเจกต์ของเรามีไฟล์ compose 2 ไฟล์สำหรับคนละสถานการณ์</p>
      <Table
        head={['ไฟล์', 'ใช้เมื่อ', 'ลักษณะ']}
        rows={[
          [<code key="a">docker-compose.yml</code>, 'dev บนเครื่องเรา', 'build จาก source, bind mount, เปิด port ทุกตัว, hot reload'],
          [<code key="b">docker-compose.prod.yml</code>, 'บน VPS', 'ใช้ image สำเร็จรูปจาก registry, ไม่ mount โค้ด, restart อัตโนมัติ, เปิด port น้อยที่สุด'],
        ]}
      />
      <p>
        เลือกไฟล์ด้วย <code>-f</code>
      </p>
      <CodeBlock code={`docker compose -f docker-compose.prod.yml up -d`} />
      <Callout kind="tip">
        <p>
          Compose ยังรองรับไฟล์ <code>docker-compose.override.yml</code> ที่จะถูก merge ทับไฟล์หลักอัตโนมัติ
          เหมาะกับการตั้งค่าส่วนตัวแต่ละคน (เช่น เปลี่ยน port ที่ชนกับโปรแกรมอื่นในเครื่อง) โดยไม่ต้องแก้ไฟล์ที่ทั้งทีมใช้
        </p>
      </Callout>

      <h2 id="debug">ดีบักใน container</h2>
      <CodeBlock
        code={`docker compose ps                  # service ไหนตาย? (ดูคอลัมน์ STATUS)
docker compose logs --tail=50 api  # ดู log 50 บรรทัดล่าสุด
docker compose exec api sh         # เข้าไปดูข้างใน
docker compose exec api env        # env ถูกส่งเข้าไปครบไหม
docker compose config              # ดูไฟล์ compose หลังแทนค่า .env แล้ว`}
      />

      <h2 id="problems">ปัญหาที่เจอบ่อย</h2>
      <h3>Port ชนกัน</h3>
      <CodeBlock output code={`Bind for 0.0.0.0:5432 failed: port is already allocated`} />
      <p>
        มี Postgres ตัวอื่นรันบนเครื่องอยู่แล้ว เปลี่ยนฝั่งซ้ายของ ports เป็น <code>"5433:5432"</code> หรือปิดตัวที่ชน
      </p>

      <h3>Hot reload ไม่ทำงานบน Windows</h3>
      <p>
        เช็คว่ามี <code>watch: {'{'} usePolling: true {'}'}</code> ใน vite.config.js หรือย้ายโปรเจกต์ไปอยู่ใน WSL
      </p>

      <h3>เพิ่ม package แล้ว container หา module ไม่เจอ</h3>
      <p>
        ลืม <code>--build</code> image ยังเป็น node_modules ชุดเก่า ถ้ายังไม่หาย volume <code>/app/node_modules</code>{' '}
        อาจเก็บของเก่าไว้ ลองสั่ง
      </p>
      <CodeBlock code={`docker compose down\ndocker compose up -d --build --renew-anon-volumes`} />

      <h3>API ต่อ database ไม่ได้ (ECONNREFUSED)</h3>
      <ul>
        <li>
          ตั้ง <code>DB_HOST</code> เป็น <code>localhost</code> ผิด ต้องเป็นชื่อ service <code>db</code>
        </li>
        <li>
          ไม่ได้สร้างไฟล์ <code>.env</code> ค่า <code>{'${DB_PASSWORD}'}</code> เลยว่าง ดูด้วย{' '}
          <code>docker compose config</code>
        </li>
      </ul>

      <Recap
        items={[
          'แก้โค้ด = รีโหลดเอง, แก้ package.json/Dockerfile = up --build',
          'ติดตั้ง package ผ่าน docker compose exec แล้ว rebuild',
          'แยก docker-compose.yml (dev) กับ docker-compose.prod.yml (production)',
          'docker compose config / logs / exec คือเครื่องมือดีบักหลัก',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'แก้ไฟล์ frontend/src/App.jsx ระหว่างที่ compose รันอยู่ ต้องทำอะไรต่อ',
    choices: ['docker compose up --build', 'docker compose restart web', 'ไม่ต้องทำอะไร Vite รีโหลดให้เอง', 'ลบ volume'],
    answer: 2,
    explain: 'bind mount ส่งไฟล์เข้า container ทันที และ Vite HMR อัปเดตหน้าเว็บให้',
  },
  {
    q: 'เพิ่ม dependency ใหม่ใน package.json แล้ว ต้องใช้คำสั่งไหน',
    choices: ['docker compose logs', 'docker compose up -d --build', 'docker compose ps', 'docker compose down -v'],
    answer: 1,
    explain: 'ต้อง build image ใหม่ให้ npm install ทำงานกับ package.json ล่าสุด',
  },
  {
    q: 'อยากดูไฟล์ compose หลังแทนค่าจาก .env แล้วเพื่อเช็คว่าค่าถูกไหม ใช้คำสั่งไหน',
    choices: ['docker compose config', 'docker compose env', 'docker compose inspect', 'cat .env'],
    answer: 0,
    explain: 'docker compose config แสดงผลลัพธ์สุดท้ายที่ Compose จะใช้จริง',
  },
]
