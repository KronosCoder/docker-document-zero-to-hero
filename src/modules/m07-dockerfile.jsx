import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Recap, Table, Explain, FileTree } from '../components/Bits.jsx'
import apiDockerfile from '../../sample-project/api/Dockerfile?raw'
import apiDockerignore from '../../sample-project/api/.dockerignore?raw'

export const meta = {
  num: 7,
  slug: 'dockerfile',
  part: 2,
  title: 'Dockerfile ทีละบรรทัด',
  summary: 'เขียน Dockerfile แรกให้ API ของเรา และเข้าใจทุกคำสั่งที่ใช้บ่อย',
  minutes: 20,
}

export default function Content() {
  return (
    <>
      <h2 id="what">Dockerfile คืออะไร</h2>
      <p>
        <strong>Dockerfile</strong> คือไฟล์ข้อความธรรมดาที่บอก Docker ว่า <strong>จะสร้าง image ยังไง</strong>{' '}
        ทีละขั้นตอน เหมือนสูตรอาหาร: ใช้วัตถุดิบอะไรเป็นฐาน ใส่อะไรเพิ่ม และพอเสร็จแล้วจะเสิร์ฟยังไง
      </p>
      <p>เราจะเริ่มจาก API (Express) ของโปรเจกต์ Harbor Notes เพราะเป็น Node.js ล้วนๆ เข้าใจง่ายที่สุด</p>

      <FileTree
        title="sample-project/api"
        items={[
          { name: 'api/', dir: true, depth: 0 },
          { name: 'src/', dir: true, depth: 1 },
          { name: 'index.js', depth: 2, note: 'Express server' },
          { name: 'db.js', depth: 2, note: 'เชื่อมต่อ Postgres' },
          { name: 'package.json', depth: 1 },
          { name: 'package-lock.json', depth: 1 },
          { name: '.dockerignore', depth: 1, hl: true },
          { name: 'Dockerfile', depth: 1, hl: true },
        ]}
      />

      <h2 id="full">Dockerfile ฉบับเต็ม</h2>
      <CodeBlock lang="docker" title="sample-project/api/Dockerfile" code={apiDockerfile} />

      <h2 id="line-by-line">อธิบายทีละบรรทัด</h2>
      <Explain
        rows={[
          ['FROM node:24-alpine', 'เลือก image ฐาน: Node 24 บน Alpine Linux ทุก Dockerfile ต้องเริ่มด้วย FROM'],
          ['ENV NODE_ENV=production', 'ตั้ง environment variable ที่จะมีอยู่ทั้งตอน build และตอนรัน'],
          ['WORKDIR /app', 'ตั้งโฟลเดอร์ทำงาน ถ้ายังไม่มีจะสร้างให้ คำสั่งถัดไปทั้งหมดจะทำในโฟลเดอร์นี้ (เหมือน cd)'],
          ['COPY package*.json ./', 'copy package.json และ package-lock.json จากเครื่องเราเข้าไปใน /app'],
          ['RUN npm ci --omit=dev', 'รันคำสั่งตอน build: ติดตั้งเฉพาะ dependencies ที่ใช้ใน production ตาม lock file เป๊ะๆ'],
          ['COPY src ./src', 'copy source code เข้าไป (วางไว้หลัง npm ci เพื่อใช้ cache)'],
          ['USER node', 'เปลี่ยนไปใช้ user ธรรมดาชื่อ node แทน root เพื่อความปลอดภัย'],
          ['EXPOSE 3000', 'บอกว่าแอปฟังที่ port 3000 (เป็นแค่เอกสาร ไม่ได้เปิด port ให้จริง ต้องใช้ -p)'],
          ['HEALTHCHECK ...', 'ให้ Docker ยิง /api/health ทุก 30 วินาที เพื่อรู้ว่าแอปยังทำงานดีไหม'],
          ['CMD ["node", "src/index.js"]', 'คำสั่ง default ที่จะรันเมื่อ container start'],
        ]}
      />

      <Callout kind="note">
        <p>
          <code>npm ci</code> ต่างจาก <code>npm install</code> ตรงที่มันติดตั้งตาม <code>package-lock.json</code>{' '}
          เป๊ะทุกเวอร์ชัน และจะ error ถ้า lock file ไม่ตรงกับ package.json เหมาะกับการ build ที่ต้องได้ผลเหมือนเดิมทุกครั้ง
        </p>
      </Callout>

      <h2 id="instructions">สรุปคำสั่งที่ใช้บ่อย</h2>
      <Table
        head={['คำสั่ง', 'ทำงานตอน', 'ใช้ทำอะไร']}
        rows={[
          [<code key="a">FROM</code>, 'build', 'image ฐาน'],
          [<code key="b">WORKDIR</code>, 'build', 'ตั้งโฟลเดอร์ทำงาน'],
          [<code key="c">COPY</code>, 'build', 'copy ไฟล์จากเครื่องเข้า image'],
          [<code key="d">RUN</code>, 'build', 'รันคำสั่ง เช่น ติดตั้ง package'],
          [<code key="e">ENV</code>, 'build + run', 'environment variable'],
          [<code key="f">ARG</code>, 'build เท่านั้น', 'ตัวแปรที่ส่งตอน build (--build-arg)'],
          [<code key="g">EXPOSE</code>, '(เอกสาร)', 'บอกว่าแอปใช้ port อะไร'],
          [<code key="h">USER</code>, 'build + run', 'เปลี่ยน user ที่ใช้รัน'],
          [<code key="i">CMD</code>, 'run', 'คำสั่ง default ตอน start (override ได้)'],
          [<code key="j">ENTRYPOINT</code>, 'run', 'คำสั่งหลักที่ override ยากกว่า CMD'],
        ]}
      />

      <h3>CMD แบบ exec form vs shell form</h3>
      <CodeBlock
        lang="docker"
        code={`CMD ["node", "src/index.js"]   # exec form (แนะนำ)
CMD node src/index.js          # shell form`}
      />
      <p>
        ใช้ <strong>exec form</strong> (แบบ JSON array) เสมอ เพราะ Node จะเป็น process หลัก (PID 1) โดยตรง
        เวลาสั่ง <code>docker stop</code> จะได้รับสัญญาณปิดตัวอย่างสุภาพ ถ้าใช้ shell form สัญญาณจะไปติดที่ shell
        แทน แล้ว Docker ต้องรอ 10 วินาทีก่อนบังคับ kill
      </p>

      <h2 id="dockerignore">.dockerignore: อย่าส่งขยะเข้า image</h2>
      <p>
        ตอน build Docker จะส่งไฟล์ทั้งโฟลเดอร์ (เรียกว่า <strong>build context</strong>) ไปให้ Daemon
        ไฟล์ <code>.dockerignore</code> ทำงานเหมือน <code>.gitignore</code> คือบอกว่าไฟล์ไหนไม่ต้องส่ง
      </p>
      <CodeBlock lang="bash" title="sample-project/api/.dockerignore" code={apiDockerignore} />
      <Callout kind="warn">
        <p>
          ต้องใส่ <code>node_modules</code> และ <code>.env</code> เสมอ <code>node_modules</code> บน Windows
          ใช้กับ Linux ใน container ไม่ได้ และ <code>.env</code> มักมีรหัสผ่าน ถ้าหลุดเข้า image
          ใครที่ได้ image ไปก็อ่านรหัสได้
        </p>
      </Callout>

      <h2 id="build">Build และ Run</h2>
      <p>
        เข้าไปที่โฟลเดอร์ <code>sample-project</code> แล้วสั่ง build
      </p>
      <CodeBlock code={`cd sample-project\ndocker build -t harbor-api ./api`} />
      <ul>
        <li>
          <code>-t harbor-api</code>: ตั้งชื่อ (tag) ให้ image ถ้าไม่ใส่ tag จะได้ <code>:latest</code>
        </li>
        <li>
          <code>./api</code>: build context คือโฟลเดอร์ที่มี Dockerfile และไฟล์ที่จะ COPY
        </li>
      </ul>
      <p>build เสร็จแล้วลองรัน</p>
      <CodeBlock code={`docker run --rm -p 3000:3000 --name api harbor-api`} />
      <p>เปิดอีก terminal แล้วเช็ค health</p>
      <CodeBlock code={`curl http://localhost:3000/api/health`} />
      <CodeBlock output code={`{"status":"db-unavailable"}`} />
      <Callout kind="tip">
        <p>
          ได้ <code>db-unavailable</code> คือ <strong>ถูกต้องแล้ว</strong> API รันได้ แต่ยังไม่มี database ให้คุย
          เดี๋ยวเราจะเติม PostgreSQL ในบทที่ 12 และประกอบทุกอย่างด้วย Compose ในบทที่ 13
        </p>
      </Callout>

      <Recap
        items={[
          'Dockerfile = สูตรสร้าง image เริ่มด้วย FROM เสมอ',
          'RUN ทำงานตอน build, CMD ทำงานตอน container start',
          'ใช้ CMD แบบ exec form ["node", "..."] เพื่อให้ปิดตัวได้สุภาพ',
          '.dockerignore กัน node_modules และ .env ไม่ให้หลุดเข้า image',
          'docker build -t ชื่อ ./โฟลเดอร์ แล้ว docker run -p ...',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'คำสั่งไหนใน Dockerfile ทำงาน "ตอน container start" ไม่ใช่ตอน build',
    choices: ['RUN', 'COPY', 'CMD', 'FROM'],
    answer: 2,
    explain: 'CMD กำหนดคำสั่งที่จะรันเมื่อ container เริ่มทำงาน ส่วน RUN/COPY/FROM ทำงานตอน build',
  },
  {
    q: 'EXPOSE 3000 ทำให้เข้าแอปจาก browser ที่ localhost:3000 ได้ทันทีหรือไม่',
    choices: ['ได้ทันที', 'ไม่ได้ ต้องใช้ -p 3000:3000 ตอน run ด้วย', 'ได้เฉพาะบน Linux', 'ได้ถ้าใช้ USER root'],
    answer: 1,
    explain: 'EXPOSE เป็นแค่เอกสารบอกว่าแอปใช้ port อะไร การเปิดจริงต้องใช้ -p',
  },
  {
    q: 'ทำไมต้องใส่ node_modules ใน .dockerignore',
    choices: [
      'เพราะ node_modules มีไวรัส',
      'ให้ build context เล็กลง และไม่เอา module ที่ติดตั้งบนเครื่องเรา (อาจคนละ OS) เข้า image',
      'เพราะ Docker อ่าน node_modules ไม่ได้',
      'ไม่จำเป็นต้องใส่',
    ],
    answer: 1,
    explain: 'เราให้ npm ci ใน container ติดตั้งใหม่สำหรับ Linux แทน และ build context จะเล็กลงมาก',
  },
]
