import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Diagram, Photo } from '../components/Figure.jsx'
import { Recap, Explain, Steps, Step } from '../components/Bits.jsx'
import { ComposeArch } from '../diagrams/index.jsx'
import composeDev from '../../sample-project/docker-compose.yml?raw'
import envExample from '../../sample-project/.env.example?raw'

export const meta = {
  num: 13,
  slug: 'compose',
  part: 3,
  title: 'Docker Compose: web + api + db',
  summary: 'ประกอบทั้งระบบด้วยไฟล์เดียว แล้วรันทุกอย่างด้วยคำสั่งเดียว',
  minutes: 22,
}

export default function Content() {
  return (
    <>
      <h2 id="why">
        จากคำสั่ง<span className="nowrap">ยาวเหยียด</span> <span className="nowrap">สู่ไฟล์เดียว</span>
      </h2>
      <p>
        บทที่แล้วเราต้องพิมพ์ <code>docker network create</code>, <code>docker run</code> ยาวๆ 3 รอบ
        พร้อม flag อีกเพียบ ถ้าลืม flag เดียวระบบก็พัง <strong>Docker Compose</strong> แก้ปัญหานี้ด้วยการให้เราเขียน
        ทุกอย่างลงในไฟล์ YAML ไฟล์เดียว แล้วสั่ง
      </p>
      <CodeBlock code={`docker compose up`} />
      <p>Compose จะสร้าง network, volume และรัน container ทุกตัวตามลำดับที่ถูกต้องให้เอง</p>

      <Photo
        id="container-terminal-hamburg"
        caption="ท่าเรือจัดการตู้หลายร้อยใบพร้อมกันอย่างเป็นระบบ Compose ก็ทำหน้าที่แบบเดียวกันกับ container ของเรา"
        alt="เครนยกตู้คอนเทนเนอร์หลายตัวที่ท่าเรือ Hamburg มีเรือจอดอยู่ด้านล่าง"
      />

      <h2 id="architecture">สิ่งที่เรากำลังจะสร้าง</h2>
      <Diagram caption="3 service อยู่ใน network เดียวกัน เรียกกันด้วยชื่อ service">
        <ComposeArch />
      </Diagram>

      <h2 id="file">docker-compose.yml ฉบับเต็ม</h2>
      <CodeBlock lang="yaml" title="sample-project/docker-compose.yml" code={composeDev} />

      <h2 id="explain">อ่านไฟล์ทีละส่วน</h2>
      <h3>services</h3>
      <p>
        แต่ละ key ใต้ <code>services</code> คือ container 1 ตัว (<code>web</code>, <code>api</code>,{' '}
        <code>db</code>) <strong>ชื่อ service จะกลายเป็น hostname</strong> ใน network ด้วย
        จึงเป็นเหตุผลที่ API ตั้ง <code>DB_HOST: db</code> และ Vite proxy ไปที่ <code>http://api:3000</code>
      </p>
      <Explain
        rows={[
          ['build: ./api', 'build image จาก Dockerfile ในโฟลเดอร์ api (แทน docker build)'],
          ['build.dockerfile', 'ระบุชื่อ Dockerfile เมื่อไม่ได้ใช้ชื่อมาตรฐาน (web ใช้ Dockerfile.dev)'],
          ['image: postgres:17-alpine', 'ใช้ image สำเร็จรูป ไม่ต้อง build'],
          ['command: npm run dev', 'override CMD ใน Dockerfile'],
          ['ports', 'เหมือน -p ใช้เปิดให้เครื่องเราเข้าถึง'],
          ['environment', 'เหมือน -e ค่า ${DB_USER} จะถูกอ่านจากไฟล์ .env'],
          ['volumes', 'เหมือน -v ทั้ง bind mount และ named volume'],
          ['depends_on', 'ลำดับการเริ่ม: รอ service อื่นก่อน'],
          ['healthcheck', 'วิธีเช็คว่า service พร้อมใช้งานจริง'],
        ]}
      />

      <h3>depends_on + healthcheck</h3>
      <p>
        <code>depends_on</code> แบบธรรมดาแค่รอให้ container ของ db <strong>เริ่ม</strong> แต่ Postgres
        ต้องใช้เวลาอีกหลายวินาทีกว่าจะ <strong>พร้อมรับ connection</strong> ถ้า API เชื่อมต่อเร็วเกินไปจะ error
      </p>
      <p>
        จึงใช้ <code>condition: service_healthy</code> ร่วมกับ <code>healthcheck</code> ที่รัน{' '}
        <code>pg_isready</code> ทุก 5 วินาที API จะเริ่มก็ต่อเมื่อ db ตอบว่าพร้อมแล้วจริงๆ
      </p>

      <h3>volumes (ระดับบนสุด)</h3>
      <p>
        <code>db-data:</code> ที่ท้ายไฟล์คือการประกาศ <strong>named volume</strong> ให้ Compose สร้างให้
        ข้อมูลใน database จะอยู่รอดแม้สั่ง <code>docker compose down</code>
      </p>

      <h2 id="env">ไฟล์ .env</h2>
      <p>
        Compose จะอ่านไฟล์ชื่อ <code>.env</code> ที่อยู่ข้าง docker-compose.yml อัตโนมัติ แล้วเอาค่าไปแทน{' '}
        <code>{'${...}'}</code> ในไฟล์ เราเตรียมตัวอย่างไว้ให้แล้ว
      </p>
      <CodeBlock lang="ini" title="sample-project/.env.example" code={envExample} />

      <h2 id="run">ลงมือรันทั้งระบบ</h2>
      <Steps>
        <Step title="เตรียมไฟล์ .env">
          <CodeBlock lang="powershell" title="PowerShell" code={`cd sample-project\nCopy-Item .env.example .env`} />
          <CodeBlock title="bash" code={`cd sample-project\ncp .env.example .env`} />
        </Step>
        <Step title="Build และ start ทุก service">
          <CodeBlock code={`docker compose up --build`} />
          <p>
            ครั้งแรกจะใช้เวลาสักพักเพราะต้อง pull image และ build จะเห็น log ของทั้ง 3 service ไหลรวมกัน
            โดยมีชื่อ service นำหน้าแต่ละบรรทัด
          </p>
        </Step>
        <Step title="เปิดแอป">
          <p>
            เปิด <code>http://localhost:5173</code> จะเห็นรายการ to-do 3 รายการจาก init.sql ลองเพิ่ม ติ๊ก และลบดู
            ทุกอย่างวิ่งผ่าน React → API → PostgreSQL ใน container ทั้งหมด
          </p>
        </Step>
        <Step title="หยุดระบบ">
          <p>
            กด <kbd>Ctrl</kbd> + <kbd>C</kbd> แล้วสั่ง
          </p>
          <CodeBlock code={`docker compose down`} />
          <p>
            container และ network ถูกลบ แต่ <strong>volume db-data ยังอยู่</strong> รันใหม่ข้อมูลก็ยังครบ
          </p>
        </Step>
      </Steps>

      <Callout kind="win">
        <p>
          ยินดีด้วย! ตอนนี้ใครก็ตามที่ clone โปรเจกต์นี้ไป แค่สร้าง .env แล้วสั่ง <code>docker compose up</code>{' '}
          ก็ได้ระบบ full-stack ครบทุกชิ้นบนเครื่องตัวเอง โดยไม่ต้องติดตั้ง Node หรือ PostgreSQL เลย
        </p>
      </Callout>

      <h2 id="commands">คำสั่ง Compose ที่ใช้บ่อย</h2>
      <CodeBlock
        code={`docker compose up -d            # รันเบื้องหลัง
docker compose ps               # ดูสถานะทุก service
docker compose logs -f api      # ดู log เฉพาะ api แบบ real-time
docker compose exec db psql -U postgres -d harbor   # เข้า psql
docker compose restart api      # restart เฉพาะ api
docker compose up -d --build    # build ใหม่แล้วรัน (หลังแก้ Dockerfile / package.json)
docker compose down             # หยุดและลบ container + network
docker compose down -v          # ลบ volume ด้วย (ข้อมูล database หาย!)`}
      />
      <Callout kind="tip">
        <p>
          สังเกตว่าคำสั่ง <code>exec</code>, <code>logs</code> ใช้ <strong>ชื่อ service</strong> ได้เลย
          ไม่ต้องไปหาชื่อ container หรือ ID ให้วุ่นวาย
        </p>
      </Callout>

      <Recap
        items={[
          'docker-compose.yml รวม build, ports, env, volumes, network ไว้ในไฟล์เดียว',
          'ชื่อ service = hostname ใน network ที่ Compose สร้างให้',
          'depends_on + condition: service_healthy รอให้ database พร้อมจริงก่อน',
          '.env ถูกอ่านอัตโนมัติและใช้แทน ${VAR} ในไฟล์',
          'down เก็บ volume ไว้ ส่วน down -v ลบข้อมูลทิ้งด้วย',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'ใน docker-compose.yml มี service ชื่อ db API ควรต่อ database ด้วย host อะไร',
    choices: ['localhost', 'db', 'postgres.local', 'host.docker.internal'],
    answer: 1,
    explain: 'Compose สร้าง network ให้และใช้ชื่อ service เป็น hostname',
  },
  {
    q: 'ทำไมต้องใช้ condition: service_healthy แทน depends_on ธรรมดา',
    choices: [
      'เพราะ depends_on ธรรมดาใช้ไม่ได้แล้ว',
      'เพื่อรอให้ database พร้อมรับ connection จริง ไม่ใช่แค่ container เริ่มทำงาน',
      'เพื่อให้ build เร็วขึ้น',
      'เพื่อเปิด port อัตโนมัติ',
    ],
    answer: 1,
    explain: 'Postgres ต้องใช้เวลาสักพักหลัง container start ถึงจะพร้อม healthcheck ช่วยบอกจังหวะนั้น',
  },
  {
    q: 'คำสั่งไหนทำให้ข้อมูลใน database (named volume) หายไป',
    choices: ['docker compose down', 'docker compose stop', 'docker compose down -v', 'docker compose restart'],
    answer: 2,
    explain: '-v สั่งให้ลบ volume ที่ประกาศในไฟล์ด้วย ข้อมูลจึงหาย',
  },
]
