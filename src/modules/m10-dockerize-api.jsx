import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Recap, Table } from '../components/Bits.jsx'
import dbJs from '../../sample-project/api/src/db.js?raw'

export const meta = {
  num: 10,
  slug: 'dockerize-api',
  part: 3,
  title: 'Node API: Config ด้วย Environment',
  summary: 'ทำให้ API ตั้งค่าได้จากภายนอก ใช้ image เดียวกันทั้ง dev และ production',
  minutes: 16,
}

export default function Content() {
  return (
    <>
      <h2 id="principle">หลักการ: build ครั้งเดียว รันได้ทุกที่</h2>
      <p>
        ในบทที่ 7 เราสร้าง image ของ API ได้แล้ว แต่ API ต้องรู้ว่าจะไปต่อ database ที่ไหน ใช้ user อะไร รหัสอะไร
        ค่าพวกนี้ <strong>ไม่เหมือนกัน</strong> ในแต่ละ environment (เครื่องเรา, staging, production)
      </p>
      <p>
        หลักการที่ดีคือ <strong>ห้ามฝังค่า config ลงในโค้ดหรือใน image</strong> แต่ให้อ่านจาก{' '}
        <strong>environment variables</strong> ตอนรัน image เดียวกันจึงเอาไปรันได้ทุกที่ แค่เปลี่ยน env
        (แนวคิดนี้มาจาก <em>The Twelve-Factor App</em>)
      </p>

      <h2 id="read-env">อ่านค่าจาก process.env</h2>
      <CodeBlock lang="javascript" title="sample-project/api/src/db.js" code={dbJs} />
      <p>
        ทุกค่ามี default ไว้ (เช่น <code>localhost</code>) เพื่อให้รันบนเครื่องได้ตรงๆ แต่ตอนรันใน Docker
        เราจะส่งค่าจริงเข้าไปทับ
      </p>

      <h2 id="pass-env">3 วิธีส่ง env เข้า container</h2>
      <h3>1. ส่งทีละตัวด้วย -e</h3>
      <CodeBlock code={`docker run --rm -p 3000:3000 \\\n  -e DB_HOST=db \\\n  -e DB_PASSWORD=secret \\\n  harbor-api`} />

      <h3>2. ส่งทั้งไฟล์ด้วย --env-file</h3>
      <CodeBlock lang="ini" title=".env" code={`DB_HOST=db\nDB_USER=postgres\nDB_PASSWORD=secret\nDB_NAME=harbor`} />
      <CodeBlock code={`docker run --rm -p 3000:3000 --env-file .env harbor-api`} />

      <h3>3. กำหนดใน docker-compose.yml</h3>
      <p>เป็นวิธีที่เราจะใช้จริง (บทที่ 13) อ่านง่ายและเก็บไว้ในไฟล์เดียว</p>

      <h2 id="check-env">เช็คว่า env เข้าไปจริงไหม</h2>
      <CodeBlock code={`docker run --rm --env-file .env harbor-api env | grep DB_`} />
      <p>
        คำสั่งต่อท้าย (<code>env</code>) จะ <strong>override CMD</strong> ของ image ชั่วคราว ทำให้ container
        พิมพ์ environment ทั้งหมดออกมาแทนที่จะรัน server เป็นทริคดีบักที่ใช้บ่อยมาก
      </p>

      <Callout kind="warn">
        <p>
          ห้ามใช้ <code>ENV DB_PASSWORD=...</code> ใน Dockerfile สำหรับค่าลับ เพราะมันถูกบันทึกลงใน image
          และใครก็ดูได้ด้วย <code>docker history</code> หรือ <code>docker inspect</code> ค่าลับต้องส่งตอนรันเท่านั้น
          และไฟล์ <code>.env</code> ต้องอยู่ใน <code>.gitignore</code> เสมอ
        </p>
      </Callout>

      <h2 id="listen">Listen ที่ 0.0.0.0 และรับสัญญาณปิด</h2>
      <CodeBlock
        lang="javascript"
        title="sample-project/api/src/index.js (บางส่วน)"
        code={`const port = Number(process.env.PORT || 3000)
// ต้อง listen ที่ 0.0.0.0 เพื่อให้เข้าจากนอก container ได้
app.listen(port, '0.0.0.0', () => {
  console.log(\`API listening on port \${port}\`)
})`}
      />
      <ul>
        <li>
          <strong>0.0.0.0</strong>: เหตุผลเดียวกับ Vite ในบทที่ 8 ถ้า listen ที่ 127.0.0.1 จะรับได้แค่จากใน container
        </li>
        <li>
          <strong>console.log</strong>: ใน Docker ให้เขียน log ออก stdout/stderr ตรงๆ ไม่ต้องเขียนลงไฟล์
          แล้วดูด้วย <code>docker logs</code> ได้เลย
        </li>
      </ul>

      <h2 id="dev-mode">โหมด dev ของ API: node --watch</h2>
      <p>
        Node.js รุ่นใหม่มี <code>--watch</code> ในตัว แก้ไฟล์แล้ว restart server ให้เอง ไม่ต้องลง nodemon
        เราใส่ไว้เป็น script <code>dev</code> แล้ว
      </p>
      <CodeBlock lang="json" title="api/package.json (บางส่วน)" code={`"scripts": {\n  "dev": "node --watch src/index.js",\n  "start": "node src/index.js"\n}`} />
      <p>ตอน dev เราจะ override CMD ให้รัน dev และ bind mount โฟลเดอร์ src เข้าไป</p>
      <CodeBlock
        code={`docker run --rm -p 3000:3000 \\\n  -v "$(pwd)/src:/app/src" \\\n  harbor-api npm run dev`}
      />
      <Callout kind="tip">
        <p>
          สังเกตว่า <strong>ใช้ image เดียวกัน</strong> กับ production แค่เปลี่ยนคำสั่งที่รันและ mount โค้ดเข้าไป
          สำหรับ API ที่ไม่มีขั้นตอน build วิธีนี้สะดวกมาก ไม่ต้องมี Dockerfile.dev แยก
        </p>
      </Callout>

      <h2 id="summary-table">สรุปค่า config ของ API</h2>
      <Table
        head={['ตัวแปร', 'ความหมาย', 'ค่า default']}
        rows={[
          [<code key="1">PORT</code>, 'port ที่ API ฟัง', '3000'],
          [<code key="2">DB_HOST</code>, 'host ของ Postgres (ใน Docker = ชื่อ service)', 'localhost'],
          [<code key="3">DB_PORT</code>, 'port ของ Postgres', '5432'],
          [<code key="4">DB_USER</code>, 'user ของ database', 'postgres'],
          [<code key="5">DB_PASSWORD</code>, 'รหัสผ่าน (ค่าลับ!)', 'postgres'],
          [<code key="6">DB_NAME</code>, 'ชื่อ database', 'harbor'],
        ]}
      />

      <Recap
        items={[
          'ไม่ฝัง config ใน image: อ่านจาก environment variables ตอนรัน',
          'ส่ง env ได้ด้วย -e, --env-file หรือ docker-compose.yml',
          'ห้ามใส่ค่าลับด้วย ENV ใน Dockerfile และห้าม commit .env',
          'API ต้อง listen 0.0.0.0 และ log ออก stdout',
          'image เดียวกันใช้ dev ได้ โดย override คำสั่งเป็น npm run dev + mount src',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'ข้อใดเป็นวิธีที่ "ไม่ควร" ใช้เก็บรหัสผ่าน database',
    choices: ['ส่งด้วย -e ตอน run', 'ใช้ --env-file .env (ที่ไม่ commit)', 'เขียน ENV DB_PASSWORD=... ใน Dockerfile', 'กำหนดใน compose โดยอ่านจาก .env'],
    answer: 2,
    explain: 'ENV ใน Dockerfile ถูกบันทึกลง image ใครได้ image ไปก็อ่านรหัสได้',
  },
  {
    q: 'docker run harbor-api env ทำอะไร',
    choices: [
      'รัน API ตามปกติ',
      'override CMD ให้ container พิมพ์ environment variables ออกมาแทนการรัน server',
      'ลบ env ทั้งหมด',
      'สร้างไฟล์ .env',
    ],
    answer: 1,
    explain: 'คำสั่งที่ต่อท้ายชื่อ image จะแทนที่ CMD ใช้ดีบักได้ดี',
  },
  {
    q: 'ทำไมแอปใน container ควร log ออก stdout แทนการเขียนไฟล์',
    choices: [
      'เพราะเขียนไฟล์ไม่ได้',
      'เพื่อให้ดูได้ด้วย docker logs และไม่หายไปกับ container layer',
      'เพราะเร็วกว่า 10 เท่า',
      'เพราะ Node บังคับ',
    ],
    answer: 1,
    explain: 'Docker เก็บ stdout/stderr ให้อัตโนมัติ และเครื่องมือ log ต่างๆ ก็อ่านจากตรงนี้',
  },
]
