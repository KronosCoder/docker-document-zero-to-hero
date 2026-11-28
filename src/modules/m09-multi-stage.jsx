import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Diagram } from '../components/Figure.jsx'
import { Recap, Explain, Table } from '../components/Bits.jsx'
import { MultiStage } from '../diagrams/index.jsx'
import prodDockerfile from '../../sample-project/frontend/Dockerfile?raw'
import nginxConf from '../../sample-project/frontend/nginx.conf?raw'

export const meta = {
  num: 9,
  slug: 'multi-stage-nginx',
  part: 2,
  title: 'Multi-stage Build + Nginx',
  summary: 'build React เป็นไฟล์ static แล้ว serve ด้วย Nginx ใน image ที่เล็กลงหลายเท่า',
  minutes: 20,
}

export default function Content() {
  return (
    <>
      <h2 id="problem">React ตอน production ไม่ต้องใช้ Node</h2>
      <p>
        เมื่อสั่ง <code>npm run build</code> Vite จะแปลงโค้ด React ทั้งหมดเป็นไฟล์ <strong>static</strong> ในโฟลเดอร์{' '}
        <code>dist/</code> (HTML, JS, CSS ที่ถูกย่อแล้ว) ไฟล์พวกนี้ browser อ่านได้เลย
        <strong>ไม่ต้องมี Node.js มารันอีกต่อไป</strong> ต้องการแค่ web server ธรรมดาตัวหนึ่งมาส่งไฟล์ให้
      </p>
      <p>
        ถ้าเราใช้ <code>Dockerfile.dev</code> ไปขึ้น production ตรงๆ image จะมีทั้ง Node, npm,{' '}
        <code>node_modules</code> หลายร้อย MB และ source code ทั้งหมด ซึ่ง <strong>ไม่ได้ใช้เลย</strong> ตอนรันจริง
      </p>

      <h2 id="multi-stage">Multi-stage build คืออะไร</h2>
      <p>
        คือการเขียน <strong>FROM หลายครั้งใน Dockerfile เดียว</strong> แต่ละ FROM เริ่ม stage ใหม่
        stage ก่อนหน้าใช้เป็น "โรงงาน" สำหรับ build และ stage สุดท้ายเป็น "หน้าร้าน" ที่หยิบเฉพาะของสำเร็จรูปมาวาง
        ทุกอย่างใน stage โรงงานจะถูกทิ้ง ไม่ติดไปใน image สุดท้าย
      </p>
      <Diagram caption="Stage 1 build ด้วย Node แล้ว copy แค่ dist/ ไปที่ Stage 2 ที่มีแค่ Nginx">
        <MultiStage />
      </Diagram>

      <h2 id="dockerfile">Dockerfile สำหรับ production</h2>
      <CodeBlock lang="docker" title="sample-project/frontend/Dockerfile" code={prodDockerfile} />
      <Explain
        rows={[
          ['FROM node:24-alpine AS build', 'เริ่ม stage แรกและตั้งชื่อว่า build (จะใช้อ้างอิงทีหลัง)'],
          ['RUN npm ci', 'ติดตั้งครบรวม devDependencies เพราะต้องใช้ vite ตอน build'],
          ['RUN npm run build', 'ได้ผลลัพธ์อยู่ใน /app/dist'],
          ['FROM nginx:1.28-alpine', 'เริ่ม stage ใหม่ด้วย image ของ Nginx ทุกอย่างก่อนหน้านี้จะไม่ติดมา'],
          ['COPY nginx.conf ...', 'ใส่ config ของเราเข้าไปแทนค่า default'],
          ['COPY --from=build /app/dist ...', 'ข้ามไปหยิบโฟลเดอร์ dist จาก stage ชื่อ build มาวางในที่ที่ Nginx serve'],
          ['CMD ["nginx", "-g", "daemon off;"]', 'รัน Nginx แบบ foreground เพื่อให้ container ไม่ปิดตัวเอง'],
        ]}
      />

      <h2 id="nginx-conf">nginx.conf ที่ต้องมีสำหรับ React</h2>
      <CodeBlock lang="nginx" title="sample-project/frontend/nginx.conf" code={nginxConf} />
      <p>มี 3 ส่วนสำคัญ</p>
      <ul>
        <li>
          <strong>
            <code>try_files $uri $uri/ /index.html</code>
          </strong>
          : สำคัญที่สุดสำหรับ SPA ถ้าใช้ React Router แล้ว user เข้า <code>/about</code> ตรงๆ หรือกด refresh
          Nginx จะหาไฟล์ชื่อ about ไม่เจอ บรรทัดนี้บอกว่า "ไม่เจอก็ส่ง index.html ไป" แล้วให้ React Router จัดการต่อ
        </li>
        <li>
          <strong>
            <code>location /api/</code>
          </strong>
          : ส่ง request ที่ขึ้นต้นด้วย /api ต่อไปให้ container ชื่อ <code>api</code> (reverse proxy) ทำให้ frontend
          กับ backend อยู่ domain เดียวกัน ไม่ต้องเจอปัญหา CORS
        </li>
        <li>
          <strong>
            <code>location /assets/</code>
          </strong>
          : ไฟล์ที่ Vite build ออกมามี hash ในชื่อ (เช่น <code>index-a1b2c3.js</code>) จึงให้ browser cache ได้นานถึง 1 ปี
        </li>
      </ul>
      <Callout kind="warn">
        <p>
          ลืม <code>try_files</code> คือบั๊กยอดฮิตของการ deploy React: หน้าแรกเปิดได้ แต่พอ refresh หน้าอื่นกลับเจอ{' '}
          <strong>404 Not Found</strong>
        </p>
      </Callout>

      <h2 id="build">Build แล้วเทียบขนาด</h2>
      <CodeBlock code={`cd sample-project/frontend\ndocker build -t harbor-web .\ndocker images | grep harbor-web`} />
      <Table
        head={['Image', 'มีอะไรอยู่ข้างใน', 'ขนาดโดยประมาณ']}
        rows={[
          [<code key="a">harbor-web-dev</code>, 'Node + node_modules + source code', '~300-400 MB'],
          [<code key="b">harbor-web</code>, 'Nginx + ไฟล์ static ใน dist/', '~50 MB'],
        ]}
      />
      <p>
        เล็กลง <strong>เกือบ 10 เท่า</strong> แถมไม่มี source code หรือเครื่องมือ build หลุดไปบน server ด้วย
      </p>
      <CodeBlock code={`docker run --rm -p 8080:80 harbor-web`} />
      <p>
        เปิด <code>http://localhost:8080</code> จะเห็นแอปเวอร์ชัน production (ยังต่อ API ไม่ได้ เพราะยังไม่มี container ชื่อ api
        ซึ่ง Nginx จะ error ตอนเริ่มถ้าหา host <code>api</code> ไม่เจอ เราจะรันพร้อมกันด้วย Compose ในภาค 3)
      </p>

      <Callout kind="tip">
        <p>
          ถ้ารันแล้ว container ปิดตัวทันทีพร้อม error <code>host not found in upstream "api"</code>{' '}
          ไม่ต้องตกใจ แปลว่า config ทำงานถูกต้อง แค่ยังไม่มี backend ให้ชี้ไป ระหว่างนี้ลอง comment บล็อก{' '}
          <code>location /api/</code> ออกชั่วคราวแล้ว build ใหม่เพื่อดูหน้าเว็บก่อนได้
        </p>
      </Callout>

      <h2 id="env-vars">ระวังเรื่อง environment variable ใน React</h2>
      <p>
        ตัวแปร <code>import.meta.env.VITE_*</code> ถูก <strong>ฝังลงไปในไฟล์ JS ตอน build</strong> ไม่ได้อ่านตอนรัน
        ถ้าต้องการเปลี่ยนค่า (เช่น URL ของ API) ต้อง build image ใหม่ นี่คือเหตุผลที่โปรเจกต์ของเราเรียก API
        ด้วย path แบบ relative <code>/api</code> แล้วให้ Nginx เป็นคนส่งต่อ image เดียวจึงใช้ได้ทุก environment
      </p>

      <Recap
        items={[
          'React production = ไฟล์ static ไม่ต้องใช้ Node ตอนรัน',
          'Multi-stage: stage แรก build, stage สุดท้ายเก็บแค่ผลลัพธ์ด้วย COPY --from',
          'Nginx ต้องมี try_files ... /index.html สำหรับ React Router',
          'ใช้ /api แบบ relative + Nginx proxy เพื่อให้ image เดียวใช้ได้ทุก environment',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'ข้อดีหลักของ multi-stage build คืออะไร',
    choices: [
      'build เร็วขึ้นเสมอ',
      'image สุดท้ายมีแค่สิ่งที่ใช้ตอนรัน จึงเล็กและปลอดภัยกว่า',
      'ไม่ต้องเขียน Dockerfile',
      'ใช้ Node ได้หลาย version พร้อมกัน',
    ],
    answer: 1,
    explain: 'เครื่องมือ build และ node_modules ถูกทิ้งไว้ใน stage แรก image สุดท้ายมีแค่ Nginx + dist',
  },
  {
    q: 'deploy React แล้วหน้าแรกเปิดได้ แต่ refresh ที่ /todos เจอ 404 ควรแก้ที่ไหน',
    choices: ['package.json', 'เพิ่ม try_files $uri $uri/ /index.html ใน nginx.conf', 'เปลี่ยน port', 'ใช้ node แทน nginx'],
    answer: 1,
    explain: 'Nginx ต้องส่ง index.html กลับไปเมื่อหาไฟล์ไม่เจอ เพื่อให้ React Router จัดการ route เอง',
  },
  {
    q: 'COPY --from=build /app/dist /usr/share/nginx/html หมายถึงอะไร',
    choices: [
      'copy จากเครื่องเราเข้า image',
      'copy โฟลเดอร์ dist จาก stage ที่ชื่อ build มาไว้ใน stage ปัจจุบัน',
      'ดาวน์โหลด dist จาก Docker Hub',
      'สร้างโฟลเดอร์ใหม่ชื่อ build',
    ],
    answer: 1,
    explain: '--from=<ชื่อ stage> ใช้หยิบไฟล์ข้าม stage ภายใน Dockerfile เดียวกัน',
  },
]
