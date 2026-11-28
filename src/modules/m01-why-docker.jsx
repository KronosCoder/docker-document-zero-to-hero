import Callout from '../components/Callout.jsx'
import { Photo, Diagram } from '../components/Figure.jsx'
import { Recap, Table } from '../components/Bits.jsx'
import { WorksOnMyMachine } from '../diagrams/index.jsx'

export const meta = {
  num: 1,
  slug: 'why-docker',
  part: 1,
  title: 'ทำไมต้อง Docker',
  summary: 'ปัญหาคลาสสิก "เครื่องผมรันได้นะ" และไอเดียของ container ที่มาแก้ปัญหานี้',
  minutes: 10,
}

export default function Content() {
  return (
    <>
      <h2 id="story">เรื่องเล่าที่ developer ทุกคนเคยเจอ</h2>
      <p>
        สมมติคุณเขียนแอป React + Node.js เสร็จบนเครื่องตัวเอง ทุกอย่างทำงานสวยงาม พอส่งให้เพื่อนในทีมรัน
        หรือเอาขึ้น server จริง กลับเจอ error แปลกๆ ที่ไม่เคยเห็นมาก่อน
      </p>
      <ul>
        <li>
          เพื่อนใช้ <strong>Node 18</strong> แต่คุณใช้ <strong>Node 24</strong> syntax ใหม่บางตัวเลยพัง
        </li>
        <li>Server ใช้ PostgreSQL คนละ version กับเครื่องคุณ</li>
        <li>คุณใช้ Windows แต่ server เป็น Linux path และสิทธิ์ไฟล์ทำงานไม่เหมือนกัน</li>
        <li>ลืมบอกว่าต้องติดตั้งอะไรเพิ่ม เพราะเครื่องคุณมีอยู่แล้วตั้งนาน</li>
      </ul>
      <p>
        แล้วประโยคคลาสสิกก็จะตามมา: <em>"แต่เครื่องผมรันได้นะ!"</em> (It works on my machine) ปัญหานี้ไม่ได้อยู่ที่โค้ด
        แต่อยู่ที่ <strong>environment</strong> หรือสภาพแวดล้อมที่โค้ดไปรัน ซึ่งไม่เหมือนกันในแต่ละเครื่อง
      </p>

      <Diagram caption="ปัญหาคือ environment ไม่เหมือนกัน Docker แก้โดยแพ็ก environment ไปพร้อมกับแอปเลย">
        <WorksOnMyMachine />
      </Diagram>

      <h2 id="shipping">ไอเดียมาจากการขนส่งสินค้าทางเรือ</h2>
      <p>
        ก่อนปี 1950 การขนสินค้าลงเรือเป็นงานที่วุ่นวายมาก สินค้ามีทุกรูปทรง กระสอบ ถัง ลังไม้
        ต้องใช้คนยกทีละชิ้นและจัดวางให้เข้ากับเรือแต่ละลำ จนมีคนคิดว่า{' '}
        <strong>ถ้าใส่ทุกอย่างลงกล่องเหล็กขนาดมาตรฐานเดียวกันล่ะ?</strong>
      </p>

      <Photo
        id="container-stacking"
        caption="Shipping container ขนาดมาตรฐาน ข้างในจะเป็นอะไรก็ได้ แต่เครนและเรือทุกลำยกได้ด้วยวิธีเดียวกัน"
        alt="ตู้คอนเทนเนอร์หลายสีวางซ้อนกันที่ท่าเรือ มีเครนสีเหลืองอยู่ด้านหลัง"
      />

      <p>
        ผลคือ <strong>shipping container</strong> เปลี่ยนโลก เพราะไม่ว่าข้างในจะเป็นทีวีหรือกล้วย
        ท่าเรือทุกแห่งก็ยก วาง ขนส่งได้ด้วยเครื่องมือชุดเดียวกัน Docker เอาไอเดียเดียวกันนี้มาใช้กับซอฟต์แวร์
      </p>

      <Table
        head={['โลกการขนส่ง', 'โลกซอฟต์แวร์ (Docker)']}
        rows={[
          ['สินค้าข้างใน (ทีวี, กล้วย)', 'แอปของคุณ + Node + library ทั้งหมด'],
          ['ตู้ container ขนาดมาตรฐาน', 'Docker container'],
          ['เรือ / รถบรรทุก / เครน', 'เครื่องไหนก็ได้ที่ติดตั้ง Docker'],
          ['ใบรายการสินค้า', 'Dockerfile (สูตรสร้าง container)'],
        ]}
      />

      <h2 id="what-is-docker">Docker คืออะไร</h2>
      <p>
        <strong>Docker</strong> คือเครื่องมือที่ช่วยให้เรา <strong>แพ็กแอปพร้อม environment ทั้งหมด</strong>{' '}
        (runtime, library, config) ลงในกล่องเดียวที่เรียกว่า <strong>container</strong> แล้วเอากล่องนี้ไปรันที่ไหนก็ได้
        ผลลัพธ์จะเหมือนกันทุกครั้ง
      </p>
      <Callout kind="tip">
        <p>
          จำง่ายๆ ว่า Docker = <strong>"ห่อทั้งครัวไปด้วย"</strong> แทนที่จะส่งแค่สูตรอาหาร (โค้ด)
          แล้วหวังว่าครัวปลายทางจะมีเครื่องปรุงครบ เราแพ็กเครื่องปรุงและเตาไปด้วยเลย
        </p>
      </Callout>

      <h2 id="benefits">ใช้ Docker แล้วได้อะไร</h2>
      <ul>
        <li>
          <strong>Consistency</strong>: dev, test และ production รันจากของชิ้นเดียวกัน ไม่มีข้ออ้าง "เครื่องผมรันได้"
          อีกต่อไป
        </li>
        <li>
          <strong>Onboarding เร็ว</strong>: เพื่อนใหม่ในทีม clone repo แล้วพิมพ์ <code>docker compose up</code>{' '}
          ได้ทั้งระบบ (frontend + API + database) ในคำสั่งเดียว
        </li>
        <li>
          <strong>Isolation</strong>: แต่ละโปรเจกต์มี environment ของตัวเอง โปรเจกต์ A ใช้ Postgres 14
          โปรเจกต์ B ใช้ 17 ก็ไม่ตีกัน
        </li>
        <li>
          <strong>Deploy ง่าย</strong>: server แค่มี Docker ก็พอ ไม่ต้องไปติดตั้ง Node หรือ database เอง
        </li>
        <li>
          <strong>ทิ้งได้ไม่เสียดาย</strong>: ลอง database ใหม่ก็รัน container ขึ้นมาเล่น เสร็จแล้วลบทิ้ง เครื่องยังสะอาดเหมือนเดิม
        </li>
      </ul>

      <h2 id="react-dev">แล้ว React developer อย่างเราต้องใช้ไหม</h2>
      <p>
        แอป React ที่ build แล้วเป็นแค่ไฟล์ static (HTML, JS, CSS) ฟังดูไม่จำเป็นต้องใช้ Docker
        แต่ในโปรเจกต์จริง React แทบไม่เคยอยู่ตัวเดียว มักมาพร้อม API, database, cache และ reverse proxy
        Docker ช่วยให้เราประกอบทุกชิ้นนี้เข้าด้วยกันได้อย่างเป็นระบบ ทั้งตอน dev และตอน deploy
      </p>
      <Callout kind="note">
        <p>
          ตลอดคอร์สนี้เราจะสร้างแอป <strong>Harbor Notes</strong> (to-do list) ที่มี React frontend, Express API และ
          PostgreSQL โค้ดอยู่ในโฟลเดอร์ <code>sample-project/</code> แล้วค่อยๆ dockerize ทีละส่วน
        </p>
      </Callout>

      <Recap
        items={[
          'ปัญหา "เครื่องผมรันได้" เกิดจาก environment ที่ต่างกัน ไม่ใช่จากโค้ด',
          'Docker แพ็กแอปพร้อม environment ลงใน container ที่รันได้เหมือนกันทุกที่',
          'ไอเดียมาจาก shipping container: กล่องมาตรฐาน ข้างในเป็นอะไรก็ได้',
          'ได้ทั้ง consistency, onboarding เร็ว, isolation และ deploy ง่าย',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'ต้นเหตุจริงของปัญหา "It works on my machine" คืออะไร',
    choices: ['โค้ดมี bug', 'Environment ของแต่ละเครื่องไม่เหมือนกัน', 'อินเทอร์เน็ตช้า', 'ใช้ React ผิด version'],
    answer: 1,
    explain: 'โค้ดเดียวกันอาจพังเพราะ runtime, library หรือ OS ต่างกัน Docker แก้โดยแพ็ก environment ไปด้วย',
  },
  {
    q: 'ข้อใดเปรียบเทียบได้ใกล้เคียงกับ Docker container ที่สุด',
    choices: ['ไฟล์ zip ของ source code', 'ตู้ shipping container ขนาดมาตรฐาน', 'Git repository', 'เครื่อง server'],
    answer: 1,
    explain: 'Container คือกล่องมาตรฐานที่ข้างในเป็นอะไรก็ได้ แต่ทุกที่ที่มี Docker รันได้ด้วยวิธีเดียวกัน',
  },
  {
    q: 'ข้อใด "ไม่ใช่" ประโยชน์ของ Docker',
    choices: [
      'ทีมใหม่ setup โปรเจกต์ได้ในคำสั่งเดียว',
      'แต่ละโปรเจกต์ใช้ database คนละ version ได้ไม่ตีกัน',
      'ทำให้โค้ด React เขียนเองโดยอัตโนมัติ',
      'Server แค่มี Docker ก็ deploy ได้',
    ],
    answer: 2,
    explain: 'Docker จัดการเรื่อง environment และการรัน ไม่ได้ช่วยเขียนโค้ดให้ (อันนั้นต้องพึ่งตัวเรา)',
  },
]
