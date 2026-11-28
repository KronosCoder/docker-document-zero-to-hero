import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Recap, Table } from '../components/Bits.jsx'
import composeProd from '../../sample-project/docker-compose.prod.yml?raw'

export const meta = {
  num: 15,
  slug: 'best-practices',
  part: 4,
  title: 'Best Practices ก่อนขึ้น Production',
  summary: 'image เล็ก ปลอดภัย ไม่รันด้วย root มี healthcheck และไม่มีความลับหลุด',
  minutes: 18,
}

export default function Content() {
  return (
    <>
      <h2 id="checklist">Checklist ก่อนขึ้นจริง</h2>
      <p>
        แอปที่รันได้บนเครื่องเรายังไม่เท่ากับแอปที่พร้อมสำหรับ production บทนี้รวบรวมสิ่งที่ทีมจริงทำกัน
        และเราได้ใส่ไว้ในโปรเจกต์ตัวอย่างหมดแล้ว มาดูกันว่าแต่ละข้อทำไปเพื่ออะไร
      </p>
      <Table
        head={['หมวด', 'สิ่งที่ทำ', 'อยู่ตรงไหนในโปรเจกต์']}
        rows={[
          ['ขนาด', 'ใช้ alpine + multi-stage', 'frontend/Dockerfile'],
          ['Cache', 'COPY package.json ก่อนโค้ด', 'ทุก Dockerfile'],
          ['ความปลอดภัย', 'รันด้วย user ธรรมดา', <code key="1">USER node</code>],
          ['ความปลอดภัย', 'ไม่มีความลับใน image', '.dockerignore + .env'],
          ['ความเสถียร', 'ล็อก version ของ image', <code key="2">node:24-alpine</code>],
          ['ความเสถียร', 'healthcheck', 'api/Dockerfile, compose'],
          ['ความเสถียร', 'restart อัตโนมัติ', <code key="3">restart: unless-stopped</code>],
          ['Network', 'เปิด port น้อยที่สุด', 'docker-compose.prod.yml'],
        ]}
      />

      <h2 id="small">1. ทำ image ให้เล็ก</h2>
      <ul>
        <li>
          ใช้ base image ตระกูล <code>-alpine</code> หรือ <code>-slim</code>
        </li>
        <li>ใช้ multi-stage build ทิ้งเครื่องมือ build ไว้ใน stage แรก</li>
        <li>
          ติดตั้งเฉพาะ production dependencies: <code>npm ci --omit=dev</code>
        </li>
        <li>
          มี <code>.dockerignore</code> ที่ดี
        </li>
      </ul>
      <CodeBlock code={`docker images                  # ดูขนาด\ndocker history harbor-api      # ดูว่า layer ไหนใหญ่`} />

      <h2 id="non-root">2. ไม่รันด้วย root</h2>
      <p>
        โดย default process ใน container รันด้วย <strong>root</strong> ถ้าแอปโดนเจาะ ผู้โจมตีจะได้สิทธิ์ root
        ใน container ทันที ซึ่งทำให้หาทางทะลุออกมาที่ host ได้ง่ายขึ้น
      </p>
      <CodeBlock
        lang="docker"
        title="api/Dockerfile (บางส่วน)"
        code={`COPY src ./src\n\n# ไม่รันด้วย root ใช้ user "node" ที่มากับ image\nUSER node`}
      />
      <p>
        image <code>node</code> มี user ชื่อ <code>node</code> เตรียมไว้ให้แล้ว สำหรับ image อื่นสร้างเองได้ด้วย{' '}
        <code>adduser</code> ส่วน Nginx official image จะสลับไปใช้ user ธรรมดาสำหรับ worker process ให้อยู่แล้ว
      </p>
      <CodeBlock code={`docker compose exec api whoami`} />
      <CodeBlock output code={`node`} />

      <h2 id="secrets">3. ความลับต้องไม่อยู่ใน image</h2>
      <ul>
        <li>
          ห้าม <code>COPY .env</code> และห้ามใช้ <code>ENV</code> หรือ <code>ARG</code> เก็บรหัสผ่าน
        </li>
        <li>
          ใส่ <code>.env</code> ใน <code>.gitignore</code> และ <code>.dockerignore</code>
        </li>
        <li>ส่งความลับตอนรันผ่าน environment (หรือ Docker secrets ในระบบที่ใหญ่ขึ้น)</li>
        <li>ใน CI/CD เก็บความลับไว้ใน GitHub Secrets (บทที่ 18)</li>
      </ul>
      <Callout kind="warn">
        <p>
          image ที่ push ขึ้น registry แบบ public ใครก็ pull ไปแกะดูได้ทุก layer
          ถ้ารหัสผ่านเคยหลุดเข้า image แม้จะลบใน layer ถัดไปก็ยังกู้คืนได้จาก layer ก่อนหน้า
        </p>
      </Callout>

      <h2 id="pin">4. ล็อก version</h2>
      <Table
        head={['แบบเสี่ยง', 'แบบปลอดภัย', 'เพราะ']}
        rows={[
          [<code key="1">FROM node</code>, <code key="2">FROM node:24-alpine</code>, 'Node major ใหม่อาจทำแอปพัง'],
          [<code key="3">postgres:latest</code>, <code key="4">postgres:17-alpine</code>, 'ข้อมูลข้าม major version ไม่ได้'],
          [<code key="5">npm install</code>, <code key="6">npm ci</code>, 'ติดตั้งตาม lock file เป๊ะ'],
        ]}
      />

      <h2 id="health">5. Healthcheck และ restart policy</h2>
      <p>
        container ที่ <strong>รันอยู่</strong> ไม่ได้แปลว่า <strong>ทำงานได้</strong> แอปอาจค้างหรือต่อ database ไม่ได้
        healthcheck ทำให้ Docker รู้สถานะจริง
      </p>
      <CodeBlock
        lang="docker"
        code={`HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \\\n  CMD wget -qO- http://localhost:3000/api/health || exit 1`}
      />
      <CodeBlock code={`docker compose ps`} />
      <CodeBlock
        output
        code={`NAME          SERVICE   STATUS
harbor-api-1  api       Up 2 minutes (healthy)
harbor-db-1   db        Up 2 minutes (healthy)
harbor-web-1  web       Up 2 minutes`}
      />
      <p>
        ส่วน <code>restart: unless-stopped</code> ใน compose ฝั่ง production จะ start container ใหม่ให้เองถ้ามันตาย
        หรือเมื่อ server reboot (ยกเว้นเราสั่ง stop เอง)
      </p>

      <h2 id="ports">6. เปิด port ให้น้อยที่สุด</h2>
      <p>ดูไฟล์ compose ฝั่ง production เทียบกับของ dev</p>
      <CodeBlock lang="yaml" title="sample-project/docker-compose.prod.yml" code={composeProd} />
      <ul>
        <li>
          <strong>db และ api ไม่มี ports เลย</strong>: เข้าได้จากใน network ของ compose เท่านั้น
        </li>
        <li>
          <strong>web เปิดแค่ <code>127.0.0.1:8080</code></strong>: รับเฉพาะจากเครื่อง server เอง (Nginx บน host
          จะเป็นคนรับจากอินเทอร์เน็ตแล้วส่งต่อมา) ไม่ได้เปิดสู่โลกภายนอกตรงๆ
        </li>
      </ul>
      <Callout kind="warn">
        <p>
          Docker เขียนกฎ firewall (iptables) เอง <strong>port ที่ publish ด้วย -p 8080:80 จะข้าม UFW ได้</strong>{' '}
          แม้ UFW จะบล็อกไว้ก็ตาม นี่คือเหตุผลที่เราผูกกับ <code>127.0.0.1</code> แทนการเปิดทุก interface
        </p>
      </Callout>

      <h2 id="scan">7. สแกนช่องโหว่</h2>
      <p>Docker มีเครื่องมือ Docker Scout ช่วยตรวจหาช่องโหว่ใน package ที่อยู่ใน image</p>
      <CodeBlock code={`docker scout quickview harbor-api\ndocker scout cves harbor-api`} />
      <p>ถ้าเจอช่องโหว่ระดับสูง วิธีแก้ส่วนใหญ่คืออัปเดต base image (pull ใหม่แล้ว build ใหม่) หรืออัปเดต package</p>

      <Recap
        items={[
          'image เล็ก: alpine + multi-stage + npm ci --omit=dev',
          'USER node: ไม่รันด้วย root',
          'ความลับส่งตอนรัน ห้ามอยู่ใน image หรือ git',
          'ล็อก version ทุก image',
          'healthcheck + restart: unless-stopped',
          'เปิด port น้อยที่สุด และระวัง Docker ข้าม UFW',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'ทำไมควรใส่ USER node ใน Dockerfile',
    choices: ['ให้ build เร็วขึ้น', 'ลดความเสียหายถ้าแอปโดนเจาะ เพราะไม่ได้สิทธิ์ root', 'Node บังคับ', 'ให้ image เล็กลง'],
    answer: 1,
    explain: 'หลัก least privilege: ให้สิทธิ์เท่าที่จำเป็น ถ้าโดนเจาะความเสียหายจะน้อยลง',
  },
  {
    q: 'ใน docker-compose.prod.yml ทำไม service db ไม่มี ports',
    choices: [
      'ลืมใส่',
      'ไม่จำเป็นต้องเปิดสู่ภายนอก api คุยกับ db ผ่าน network ภายในได้อยู่แล้ว',
      'Postgres ไม่ใช้ port',
      'เพราะใช้ healthcheck แทน',
    ],
    answer: 1,
    explain: 'ยิ่งเปิด port น้อย ช่องทางโจมตีก็ยิ่งน้อย',
  },
  {
    q: 'container ขึ้นสถานะ "Up" แต่แอปค้างไม่ตอบ อะไรช่วยให้ Docker รู้สถานะจริง',
    choices: ['EXPOSE', 'HEALTHCHECK', 'WORKDIR', 'LABEL'],
    answer: 1,
    explain: 'HEALTHCHECK เช็คว่าแอปตอบได้จริง และแสดงเป็น healthy/unhealthy',
  },
]
