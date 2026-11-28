import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Diagram } from '../components/Figure.jsx'
import { Recap, Table } from '../components/Bits.jsx'
import { Architecture, RecipeAnalogy } from '../diagrams/index.jsx'

export const meta = {
  num: 3,
  slug: 'architecture',
  part: 1,
  title: 'Docker Architecture',
  summary: 'รู้จักตัวละครหลัก: Client, Daemon, Image, Container และ Registry',
  minutes: 12,
}

export default function Content() {
  return (
    <>
      <h2 id="big-picture">ภาพรวมทั้งระบบ</h2>
      <p>
        ก่อนพิมพ์คำสั่งแรก มารู้จัก "ตัวละคร" ใน Docker กันก่อน เพราะ error ส่วนใหญ่ที่มือใหม่เจอ
        มาจากการสับสนว่าอะไรคืออะไร
      </p>
      <Diagram caption="Docker เป็นระบบแบบ client-server: เราพิมพ์คำสั่งที่ Client แล้ว Daemon เป็นคนลงมือทำ">
        <Architecture />
      </Diagram>

      <h2 id="client">1. Docker Client</h2>
      <p>
        คือคำสั่ง <code>docker</code> ที่เราพิมพ์ใน terminal นั่นเอง Client ไม่ได้ทำงานหนักอะไรเอง
        มันแค่ <strong>ส่งคำสั่ง</strong> ไปให้ Daemon ผ่าน API แล้วรอแสดงผลลัพธ์
      </p>

      <h2 id="daemon">2. Docker Daemon (dockerd)</h2>
      <p>
        คือ <strong>โปรแกรมเบื้องหลัง</strong> ที่ทำงานจริงทั้งหมด: build image, สร้างและรัน container, จัดการ network
        และ volume ถ้า Daemon ไม่ได้รันอยู่ คำสั่ง docker ทุกคำสั่งจะ error
      </p>
      <CodeBlock
        output
        title="เจอแบบนี้แปลว่า Daemon ยังไม่รัน (บน Windows: ยังไม่ได้เปิด Docker Desktop)"
        code={`error during connect: ... Is the docker daemon running?`}
      />

      <h2 id="image">3. Image</h2>
      <p>
        <strong>Image</strong> คือแพ็กเกจแบบ <strong>อ่านอย่างเดียว (read-only)</strong> ที่มีทุกอย่างที่แอปต้องใช้:
        ไฟล์ระบบ, runtime (เช่น Node), library และโค้ดของเรา คิดว่าเป็น <strong>แม่พิมพ์</strong> หรือ{' '}
        <strong>snapshot</strong> ที่ถูกแช่แข็งไว้
      </p>

      <h2 id="container">4. Container</h2>
      <p>
        <strong>Container</strong> คือ image ที่ถูก <strong>รันขึ้นมาแล้ว</strong> มันคือ process ที่มีชีวิต
        มีพื้นที่เขียนไฟล์ของตัวเอง จาก image เดียวเราสร้าง container ได้หลายตัวพร้อมกัน
      </p>

      <Diagram caption="Dockerfile → Image → Container เหมือน สูตร → แม่พิมพ์ → ขนมที่อบออกมา">
        <RecipeAnalogy />
      </Diagram>

      <Callout kind="tip">
        <p>
          ถ้าคุณเขียน OOP มาก่อน: <strong>Image คือ Class</strong> และ <strong>Container คือ Object (instance)</strong>{' '}
          Class มีอันเดียว แต่ <code>new</code> ออกมากี่ object ก็ได้
        </p>
      </Callout>

      <h2 id="registry">5. Registry</h2>
      <p>
        <strong>Registry</strong> คือคลังเก็บ image บนอินเทอร์เน็ต คล้าย npm registry ที่เก็บ package
        หรือ GitHub ที่เก็บโค้ด ที่ดังที่สุดคือ
      </p>
      <ul>
        <li>
          <strong>Docker Hub</strong> (hub.docker.com): มี <em>official images</em> เช่น <code>node</code>,{' '}
          <code>nginx</code>, <code>postgres</code> ที่ดูแลอย่างดี
        </li>
        <li>
          <strong>GitHub Container Registry (GHCR)</strong>: ghcr.io ผูกกับ GitHub repo ซึ่งเราจะใช้ในภาค 5
        </li>
      </ul>

      <h2 id="naming">อ่านชื่อ image ให้เป็น</h2>
      <p>ชื่อ image เต็มๆ มีโครงสร้างแบบนี้</p>
      <CodeBlock lang="text" title="รูปแบบชื่อ image" code={`[registry/][namespace/]name[:tag]`} />
      <Table
        head={['ชื่อที่เห็น', 'ความหมาย']}
        rows={[
          [<code key="a">nginx</code>, 'official image จาก Docker Hub, tag = latest (ค่า default)'],
          [<code key="b">node:24-alpine</code>, 'Node เวอร์ชัน 24 บนฐาน Alpine Linux (ตัวเล็ก)'],
          [<code key="c">postgres:17</code>, 'PostgreSQL เวอร์ชัน 17'],
          [<code key="d">ghcr.io/myname/harbor-notes-web:1.2.0</code>, 'image ของเราเองบน GHCR, tag 1.2.0'],
        ]}
      />
      <Callout kind="warn">
        <p>
          <code>latest</code> <strong>ไม่ได้แปลว่าใหม่ล่าสุดเสมอไป</strong> มันเป็นแค่ชื่อ tag default
          ใน production ควรระบุ version ให้ชัดเจน (เช่น <code>node:24-alpine</code>) เพื่อไม่ให้วันดีคืนดี image
          เปลี่ยนเองจนแอปพัง
        </p>
      </Callout>

      <h2 id="flow">ลำดับเหตุการณ์ตอนพิมพ์ docker run</h2>
      <p>
        ลองดูว่าเกิดอะไรขึ้นเมื่อพิมพ์ <code>docker run nginx</code>
      </p>
      <ol>
        <li>Client ส่งคำสั่งไปที่ Daemon</li>
        <li>Daemon ดูว่ามี image <code>nginx</code> ในเครื่องไหม</li>
        <li>
          ถ้าไม่มี จะ <strong>pull</strong> จาก Docker Hub ลงมาก่อน (ครั้งแรกจะช้าหน่อย)
        </li>
        <li>สร้าง container ใหม่จาก image นั้น</li>
        <li>Start container ให้ nginx เริ่มทำงาน</li>
      </ol>

      <Recap
        items={[
          'Client = คำสั่ง docker ที่เราพิมพ์, Daemon = ตัวทำงานจริงเบื้องหลัง',
          'Image = แม่พิมพ์อ่านอย่างเดียว, Container = image ที่ถูกรันขึ้นมา',
          'Registry = คลังเก็บ image เช่น Docker Hub และ GHCR',
          'ชื่อ image = registry/namespace/name:tag ควรระบุ tag ให้ชัดเจนเสมอ',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'ความสัมพันธ์ระหว่าง Image กับ Container คือข้อใด',
    choices: [
      'Image คือ container ที่หยุดทำงานแล้ว',
      'Container คือ instance ที่ถูกรันขึ้นมาจาก Image',
      'ทั้งสองคือสิ่งเดียวกัน',
      'Container ใช้สร้าง Image เท่านั้น',
    ],
    answer: 1,
    explain: 'Image เป็นแม่พิมพ์ read-only ส่วน container คือสิ่งที่ถูกรันขึ้นมาจาก image (คล้าย Class กับ Object)',
  },
  {
    q: 'ถ้าเจอ error "Is the docker daemon running?" ควรทำอะไรก่อน',
    choices: ['ลบ image ทั้งหมด', 'เปิด Docker Desktop / start Docker service', 'ติดตั้ง Node.js', 'เปลี่ยน tag เป็น latest'],
    answer: 1,
    explain: 'Error นี้แปลว่า Client คุยกับ Daemon ไม่ได้ เพราะ Daemon ยังไม่รัน',
  },
  {
    q: 'image ชื่อ node:24-alpine ส่วน "24-alpine" เรียกว่าอะไร',
    choices: ['Registry', 'Namespace', 'Tag', 'Container ID'],
    answer: 2,
    explain: 'ส่วนหลังเครื่องหมาย : คือ tag ใช้บอก version หรือ variant ของ image',
  },
]
