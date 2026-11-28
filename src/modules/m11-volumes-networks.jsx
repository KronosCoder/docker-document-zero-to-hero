import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Diagram } from '../components/Figure.jsx'
import { Recap, Table, Steps, Step } from '../components/Bits.jsx'
import { Storage, Network } from '../diagrams/index.jsx'

export const meta = {
  num: 11,
  slug: 'volumes-networks',
  part: 3,
  title: 'Volumes & Networks',
  summary: 'เก็บข้อมูลไม่ให้หายเมื่อลบ container และให้ container คุยกันด้วยชื่อ',
  minutes: 18,
}

export default function Content() {
  return (
    <>
      <h2 id="why-volume">ปัญหา: ข้อมูลหายเมื่อลบ container</h2>
      <p>
        จำได้ไหมว่าไฟล์ที่ container เขียนจะอยู่ใน container layer และ <strong>หายไปพร้อม container</strong>{' '}
        (บทที่ 6) ถ้าเป็น database ก็คือข้อมูลทั้งหมดหายเกลี้ยงทุกครั้งที่อัปเดต container ใหม่ ยอมไม่ได้แน่นอน
      </p>
      <p>
        ทางแก้คือ <strong>mount</strong> พื้นที่เก็บข้อมูลจากข้างนอกเข้าไปใน container ข้อมูลจะถูกเขียนลงข้างนอก
        ลบ container กี่รอบข้อมูลก็ยังอยู่
      </p>

      <Diagram caption="3 แบบของการเก็บข้อมูล เลือกตามลักษณะงาน">
        <Storage />
      </Diagram>

      <h2 id="named-volume">Named volume: เพื่อนที่ดีที่สุดของ database</h2>
      <p>
        <strong>Volume</strong> คือพื้นที่เก็บข้อมูลที่ <strong>Docker สร้างและดูแลให้</strong> เราไม่ต้องสนใจว่ามันอยู่ตรงไหนในเครื่อง
        แค่ตั้งชื่อแล้วใช้
      </p>
      <Steps>
        <Step title="สร้าง volume">
          <CodeBlock code={`docker volume create pgdata\ndocker volume ls`} />
        </Step>
        <Step title="รัน Postgres โดย mount volume">
          <CodeBlock
            code={`docker run -d --name pg \\\n  -e POSTGRES_PASSWORD=secret \\\n  -v pgdata:/var/lib/postgresql/data \\\n  postgres:17-alpine`}
          />
          <p>
            <code>-v pgdata:/var/lib/postgresql/data</code> = เอา volume ชื่อ <code>pgdata</code> ไป mount ที่โฟลเดอร์ที่ Postgres
            เก็บข้อมูล
          </p>
        </Step>
        <Step title="ลองลบ container แล้วสร้างใหม่">
          <CodeBlock
            code={`docker rm -f pg\ndocker run -d --name pg \\\n  -e POSTGRES_PASSWORD=secret \\\n  -v pgdata:/var/lib/postgresql/data \\\n  postgres:17-alpine`}
          />
          <p>ข้อมูลที่เคยสร้างไว้ยังอยู่ครบ เพราะมันอยู่ใน volume ไม่ใช่ใน container</p>
        </Step>
      </Steps>
      <CodeBlock
        code={`docker volume inspect pgdata   # ดูรายละเอียด\ndocker volume rm pgdata        # ลบ (ข้อมูลหายถาวร!)`}
      />

      <h2 id="bind-mount">Bind mount: แชร์โฟลเดอร์จากเครื่องเรา</h2>
      <p>
        เราใช้มาแล้วในบทที่ 8 ตอนทำ hot reload คือการผูก <strong>โฟลเดอร์ที่เราระบุเอง</strong> เข้าไปใน container
        เขียนด้วย path แทนชื่อ
      </p>
      <CodeBlock code={`-v ./frontend:/app        # bind mount (มี / หรือ . นำหน้า)\n-v pgdata:/var/lib/...    # named volume (เป็นชื่อเฉยๆ)`} />
      <Table
        head={['', 'Named volume', 'Bind mount']}
        rows={[
          ['ใครดูแล', 'Docker', 'เราเลือกโฟลเดอร์เอง'],
          ['เหมาะกับ', 'ข้อมูล database, ไฟล์ที่ต้องเก็บถาวร', 'source code ตอน dev, config file'],
          ['ประสิทธิภาพบน Windows/Mac', 'เร็ว', 'ช้ากว่า (ต้องข้ามระหว่าง OS)'],
          ['ใช้ใน production', 'ใช้บ่อย', 'ใช้น้อย (ส่วนมากแค่ไฟล์ config)'],
        ]}
      />
      <Callout kind="tip">
        <p>
          บน Windows ถ้า hot reload ช้า ลองย้ายโปรเจกต์ไปไว้ใน file system ของ WSL (เช่น{' '}
          <code>~/projects</code> ใน Ubuntu) แล้วเปิดด้วย VS Code แบบ WSL จะเร็วขึ้นมาก
        </p>
      </Callout>

      <h2 id="network">Network: ให้ container คุยกัน</h2>
      <p>
        API ต้องคุยกับ database แต่แต่ละ container มี network แยกของตัวเอง <code>localhost</code> ใน container API
        ก็คือตัว API เอง ไม่ใช่ database แล้วจะคุยกันยังไง?
      </p>
      <p>
        คำตอบคือสร้าง <strong>user-defined network</strong> แล้วเอา container ทั้งสองเข้าไปอยู่ด้วยกัน Docker
        จะมี <strong>DNS ภายใน</strong> ให้เรียกกันด้วย <strong>ชื่อ container</strong> ได้เลย
      </p>
      <Diagram caption="อยู่ใน network เดียวกัน = เรียกกันด้วยชื่อได้">
        <Network />
      </Diagram>

      <h3>ลองทำ</h3>
      <CodeBlock
        code={`# 1. สร้าง network
docker network create harbor-net

# 2. รัน database ใน network นี้ ตั้งชื่อว่า db
docker run -d --name db --network harbor-net \\
  -e POSTGRES_PASSWORD=secret -e POSTGRES_DB=harbor \\
  -v pgdata:/var/lib/postgresql/data \\
  postgres:17-alpine

# 3. รัน API ใน network เดียวกัน แล้วบอกว่า DB_HOST=db
docker run -d --name api --network harbor-net -p 3000:3000 \\
  -e DB_HOST=db -e DB_PASSWORD=secret \\
  harbor-api`}
      />
      <CodeBlock code={`curl http://localhost:3000/api/health`} />
      <CodeBlock output code={`{"status":"ok"}`} />
      <p>API ต่อ database ได้แล้ว เพราะคำว่า db ถูกแปลงเป็น IP ของ container db โดยอัตโนมัติ</p>

      <Callout kind="warn">
        <p>
          network ชื่อ <code>bridge</code> ที่เป็นค่า default <strong>ไม่มี DNS ให้เรียกด้วยชื่อ</strong>{' '}
          ต้องสร้าง network ของเราเองเสมอ (ข่าวดี: Docker Compose สร้างให้อัตโนมัติ)
        </p>
      </Callout>

      <h2 id="ports-vs-network">Port ที่ต้องเปิดกับที่ไม่ต้องเปิด</h2>
      <p>
        สังเกตว่าเรา <strong>ไม่ได้ใส่ -p ให้ database</strong> แต่ API ก็ยังต่อได้ เพราะคุยกันผ่าน network ภายใน
      </p>
      <ul>
        <li>
          <code>-p</code> มีไว้ให้ <strong>เครื่องเรา / โลกภายนอก</strong> เข้ามาหา container
        </li>
        <li>container ใน network เดียวกันคุยกันได้ทุก port โดยไม่ต้อง -p</li>
        <li>
          ใน production <strong>ไม่ควรเปิด port ของ database</strong> ออกไปข้างนอกเด็ดขาด
        </li>
      </ul>

      <h2 id="cleanup">เก็บกวาดก่อนไปบทถัดไป</h2>
      <CodeBlock code={`docker rm -f api db\ndocker network rm harbor-net`} />
      <p>
        คำสั่งยาวเหยียดหลายบรรทัดแบบนี้แหละที่ทำให้ Docker Compose เกิดขึ้น อีก 2 บทเราจะเขียนทั้งหมดนี้ไว้ในไฟล์เดียว
      </p>

      <Recap
        items={[
          'Named volume เก็บข้อมูลถาวร Docker ดูแลให้ เหมาะกับ database',
          'Bind mount ผูกโฟลเดอร์ในเครื่องเรา เหมาะกับ source code ตอน dev',
          'user-defined network ทำให้ container เรียกกันด้วยชื่อได้ (DNS)',
          'container ใน network เดียวกันคุยกันได้โดยไม่ต้อง -p',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'อยากเก็บข้อมูล PostgreSQL ไม่ให้หายเมื่อลบ container ควรใช้อะไร',
    choices: ['tmpfs', 'Named volume', 'EXPOSE', 'docker commit'],
    answer: 1,
    explain: 'Named volume อยู่นอก container ลบ container กี่รอบข้อมูลก็ยังอยู่',
  },
  {
    q: 'API อยู่ใน network เดียวกับ container ชื่อ db ควรตั้ง DB_HOST เป็นอะไร',
    choices: ['localhost', '127.0.0.1', 'db', '0.0.0.0'],
    answer: 2,
    explain: 'Docker DNS แปลงชื่อ container เป็น IP ให้ ส่วน localhost หมายถึงตัว API เอง',
  },
  {
    q: 'ข้อใดถูกต้องเกี่ยวกับ -p',
    choices: [
      'container จะคุยกันได้ต้องใช้ -p เสมอ',
      '-p มีไว้ให้เครื่องเราหรือโลกภายนอกเข้าถึง container',
      'ควรเปิด -p 5432 ของ database ใน production',
      '-p ใช้สร้าง network',
    ],
    answer: 1,
    explain: 'ภายใน network เดียวกันคุยกันได้โดยไม่ต้อง -p และไม่ควรเปิด port database สู่ภายนอก',
  },
]
