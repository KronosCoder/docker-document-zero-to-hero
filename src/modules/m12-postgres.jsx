import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Recap, Steps, Step, Table } from '../components/Bits.jsx'
import initSql from '../../sample-project/db/init.sql?raw'

export const meta = {
  num: 12,
  slug: 'postgres',
  part: 3,
  title: 'PostgreSQL ใน Container',
  summary: 'รัน database แบบไม่ต้องติดตั้งลงเครื่อง สร้างตารางอัตโนมัติ และสำรองข้อมูล',
  minutes: 16,
}

export default function Content() {
  return (
    <>
      <h2 id="why">ทำไมรัน database ใน Docker</h2>
      <ul>
        <li>ไม่ต้องติดตั้ง PostgreSQL ลงเครื่อง ไม่มี service ค้างกิน RAM ตอนไม่ได้ใช้</li>
        <li>แต่ละโปรเจกต์ใช้ version ของตัวเอง (เช่น 14 กับ 17) พร้อมกันได้</li>
        <li>อยากเริ่มใหม่สะอาดๆ แค่ลบ volume ทิ้ง</li>
        <li>เพื่อนในทีมได้ database version เดียวกันเป๊ะ</li>
      </ul>

      <h2 id="official-image">Official image และ environment ที่ต้องรู้</h2>
      <p>
        image <code>postgres</code> บน Docker Hub ตั้งค่าผ่าน environment variables ทั้งหมด
      </p>
      <Table
        head={['ตัวแปร', 'ความหมาย']}
        rows={[
          [<code key="1">POSTGRES_PASSWORD</code>, 'รหัสผ่านของ superuser (บังคับต้องมี)'],
          [<code key="2">POSTGRES_USER</code>, 'ชื่อ superuser (default: postgres)'],
          [<code key="3">POSTGRES_DB</code>, 'ชื่อ database ที่จะสร้างให้ตอนเริ่มครั้งแรก'],
        ]}
      />

      <h2 id="init">สร้างตารางอัตโนมัติด้วย init script</h2>
      <p>
        image ของ Postgres มีความสามารถพิเศษ: ไฟล์ <code>.sql</code> หรือ <code>.sh</code> ที่วางไว้ในโฟลเดอร์{' '}
        <code>/docker-entrypoint-initdb.d/</code> จะถูกรันอัตโนมัติ <strong>ตอนสร้าง database ครั้งแรก</strong>
      </p>
      <CodeBlock lang="sql" title="sample-project/db/init.sql" code={initSql} />
      <Callout kind="warn">
        <p>
          init script รัน <strong>แค่ครั้งแรกที่ volume ว่างเท่านั้น</strong> ถ้าแก้ไฟล์ init.sql ทีหลัง
          จะไม่มีผลกับ volume เดิม ต้องลบ volume ทิ้งก่อน (ข้อมูลหาย) หรือรัน SQL นั้นเอง
          ในงานจริงจะใช้เครื่องมือ migration (เช่น Prisma, Knex, Flyway) แทน
        </p>
      </Callout>

      <h2 id="lab">ลงมือ</h2>
      <Steps>
        <Step title="รัน Postgres พร้อม init script">
          <p>
            อยู่ที่โฟลเดอร์ <code>sample-project</code> แล้วรัน
          </p>
          <CodeBlock
            lang="powershell"
            title="PowerShell (Windows)"
            code={'docker run -d --name db `\n  -e POSTGRES_PASSWORD=secret `\n  -e POSTGRES_DB=harbor `\n  -v harbor-db:/var/lib/postgresql/data `\n  -v "${PWD}/db/init.sql:/docker-entrypoint-initdb.d/init.sql:ro" `\n  -p 5432:5432 `\n  postgres:17-alpine'}
          />
          <p>
            <code>:ro</code> ท้าย mount = read-only ให้ container อ่านได้อย่างเดียว เราเปิด <code>-p 5432</code>{' '}
            ไว้ตอนนี้เพื่อให้ต่อจากเครื่องมือบนเครื่องเราได้ (เฉพาะตอน dev)
          </p>
        </Step>
        <Step title="ดู log ว่า init ทำงานไหม">
          <CodeBlock code={`docker logs db`} />
          <CodeBlock
            output
            code={`... running /docker-entrypoint-initdb.d/init.sql
CREATE TABLE
INSERT 0 3
...
database system is ready to accept connections`}
          />
        </Step>
        <Step title="เข้าไปคุยกับ database ด้วย psql">
          <CodeBlock code={`docker exec -it db psql -U postgres -d harbor`} />
          <CodeBlock lang="sql" title="ใน psql" code={`\\dt\nSELECT * FROM todos;\n\\q`} />
          <p>
            จะเห็นตาราง <code>todos</code> พร้อมข้อมูล 3 แถวจาก init.sql โดยที่เราไม่ต้องติดตั้ง psql บนเครื่องเลย
          </p>
        </Step>
      </Steps>

      <Callout kind="tip">
        <p>
          ชอบ GUI มากกว่า? ใช้ <strong>DBeaver</strong>, <strong>TablePlus</strong> หรือ <strong>pgAdmin</strong>{' '}
          ต่อไปที่ <code>localhost:5432</code> user <code>postgres</code> รหัส <code>secret</code> ได้เลย เพราะเราเปิด port
          ไว้แล้ว
        </p>
      </Callout>

      <h2 id="backup">สำรองและกู้คืนข้อมูล</h2>
      <p>
        เพราะข้อมูลอยู่ใน volume การ backup ที่ง่ายที่สุดคือสั่ง <code>pg_dump</code> ใน container แล้วส่งผลลัพธ์ออกมาเป็นไฟล์บนเครื่อง
      </p>
      <CodeBlock
        code={`# backup
docker exec db pg_dump -U postgres harbor > backup.sql

# restore (เข้า database ที่สร้างไว้แล้ว)
docker exec -i db psql -U postgres -d harbor < backup.sql`}
      />
      <Callout kind="note">
        <p>
          บน PowerShell การใช้ <code>&gt;</code> อาจเปลี่ยน encoding ของไฟล์ ถ้าเจอปัญหาให้รันคำสั่ง backup/restore ใน WSL (Ubuntu)
          หรือใช้ <code>pg_dump -f /tmp/backup.sql</code> แล้ว <code>docker cp db:/tmp/backup.sql .</code>
        </p>
      </Callout>

      <h2 id="reset">เริ่มใหม่สะอาดๆ</h2>
      <CodeBlock code={`docker rm -f db\ndocker volume rm harbor-db`} />
      <p>รันคำสั่งในขั้นตอนแรกอีกครั้ง init.sql จะทำงานใหม่เพราะ volume ว่างแล้ว</p>

      <h2 id="version-note">เลือก version ให้ดี</h2>
      <p>
        เราใช้ <code>postgres:17-alpine</code> ทั้ง dev และ production อย่าใช้ <code>postgres:latest</code>{' '}
        เพราะเมื่อมี major version ใหม่ ข้อมูลใน volume เดิม <strong>อาจเปิดไม่ได้</strong> (Postgres ต้อง migrate
        ข้อมูลข้าม major version ด้วยขั้นตอนเฉพาะ)
      </p>

      <Recap
        items={[
          'ตั้งค่า Postgres ด้วย POSTGRES_PASSWORD / USER / DB',
          'ไฟล์ใน /docker-entrypoint-initdb.d/ รันอัตโนมัติแค่ตอน volume ว่าง',
          'docker exec -it db psql ... ใช้คุยกับ database โดยไม่ต้องติดตั้งอะไร',
          'backup ด้วย pg_dump ผ่าน docker exec',
          'ล็อก major version ไว้เสมอ ห้ามใช้ latest กับ database',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'แก้ไฟล์ init.sql เพิ่มตารางใหม่ แล้ว restart container db แต่ตารางไม่ถูกสร้าง เพราะอะไร',
    choices: [
      'ไฟล์ SQL ผิด syntax แน่นอน',
      'init script รันแค่ครั้งแรกที่ volume ยังว่าง',
      'ต้องใช้ postgres:latest',
      'ต้อง rebuild image ของ API',
    ],
    answer: 1,
    explain: 'volume มีข้อมูลอยู่แล้ว Postgres จึงข้ามขั้นตอน init ต้องลบ volume หรือรัน SQL เอง',
  },
  {
    q: 'คำสั่งใดใช้เปิด psql เข้า database harbor ใน container ชื่อ db',
    choices: [
      'docker run psql harbor',
      'docker exec -it db psql -U postgres -d harbor',
      'docker logs db psql',
      'psql docker://db',
    ],
    answer: 1,
    explain: 'docker exec -it รัน psql ที่อยู่ใน container แบบโต้ตอบได้',
  },
  {
    q: 'ทำไมไม่ควรใช้ image postgres:latest',
    choices: [
      'เพราะช้ากว่า',
      'เพราะเมื่อขึ้น major version ใหม่ ข้อมูลใน volume เดิมอาจใช้ไม่ได้',
      'เพราะไม่มี psql',
      'เพราะต้องเสียเงิน',
    ],
    answer: 1,
    explain: 'major version ของ Postgres มีรูปแบบไฟล์ข้อมูลต่างกัน ต้องล็อก version ให้ชัด',
  },
]
