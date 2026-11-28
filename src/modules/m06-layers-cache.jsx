import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Diagram } from '../components/Figure.jsx'
import { Recap } from '../components/Bits.jsx'
import { Layers } from '../diagrams/index.jsx'

export const meta = {
  num: 6,
  slug: 'layers-cache',
  part: 2,
  title: 'Image, Layers & Cache',
  summary: 'image ถูกสร้างเป็นชั้นๆ เข้าใจตรงนี้แล้วจะ build เร็วขึ้นหลายเท่า',
  minutes: 14,
}

export default function Content() {
  return (
    <>
      <h2 id="layers">Image คือ layer ซ้อนกัน</h2>
      <p>
        Image ไม่ได้เป็นไฟล์ก้อนเดียว แต่เป็น <strong>ชั้น (layer) ที่ซ้อนกันหลายชั้น</strong> คล้ายเค้กเครป
        แต่ละคำสั่งใน Dockerfile ที่เปลี่ยนไฟล์ (เช่น <code>COPY</code>, <code>RUN</code>) จะสร้าง layer ใหม่ 1 ชั้น
        ทับอยู่บนชั้นเดิม
      </p>

      <Diagram caption="ตัวอย่าง image ของแอป Node.js: แต่ละคำสั่งใน Dockerfile = 1 layer">
        <Layers />
      </Diagram>

      <ul>
        <li>
          ทุก layer ของ image เป็น <strong>read-only</strong> แก้ไม่ได้
        </li>
        <li>
          ตอนรัน container Docker จะเพิ่ม <strong>container layer</strong> บางๆ ที่เขียนได้ไว้บนสุด
          ไฟล์ที่แอปเขียนระหว่างรันจะไปอยู่ตรงนั้น และ <strong>หายไปเมื่อลบ container</strong>
        </li>
        <li>
          image หลายตัวที่ใช้ฐานเดียวกัน (เช่น <code>node:24-alpine</code>) จะ <strong>แชร์ layer ฐานร่วมกัน</strong>{' '}
          ไม่ต้องเก็บซ้ำ ประหยัดพื้นที่มาก
        </li>
      </ul>

      <Callout kind="warn">
        <p>
          เพราะ container layer หายไปเมื่อลบ container ข้อมูลสำคัญ เช่น database <strong>ห้ามเก็บไว้แค่ใน container</strong>{' '}
          ต้องใช้ volume ซึ่งจะเรียนในบทที่ 11
        </p>
      </Callout>

      <h2 id="see-layers">ลองดู layer ของจริง</h2>
      <CodeBlock code={`docker pull node:24-alpine\ndocker history node:24-alpine`} />
      <p>
        <code>docker history</code> จะแสดงทุก layer พร้อมขนาด และคำสั่งที่สร้างมันขึ้นมา
        เลื่อนดูจะเห็นว่าบาง layer มีขนาด 0B เพราะเป็นแค่ metadata (เช่น <code>ENV</code>, <code>CMD</code>)
      </p>

      <h2 id="cache">Build cache: ความลับของการ build เร็ว</h2>
      <p>
        ตอน build image Docker จะเช็คทีละคำสั่งว่า <strong>"เคยทำคำสั่งนี้ด้วย input แบบนี้มาแล้วหรือยัง"</strong>{' '}
        ถ้าเคย ก็หยิบ layer เดิมจาก cache มาใช้เลย ไม่ต้องทำใหม่
      </p>
      <p>
        แต่มีกฎสำคัญข้อเดียวที่ต้องจำ: <strong>ถ้า layer ไหนเปลี่ยน ทุก layer ที่อยู่ถัดจากนั้นจะต้อง build ใหม่หมด</strong>{' '}
        แม้คำสั่งข้างหลังจะไม่ได้เปลี่ยนก็ตาม
      </p>

      <h3>ตัวอย่างที่ทำให้ build ช้า</h3>
      <CodeBlock
        lang="docker"
        title="Dockerfile (แบบที่ไม่ควรทำ)"
        code={`FROM node:24-alpine
WORKDIR /app
COPY . .            # copy ทุกไฟล์รวมโค้ด
RUN npm ci          # ติดตั้ง dependencies`}
      />
      <p>
        แก้โค้ดแค่บรรทัดเดียว <code>COPY . .</code> ก็เปลี่ยน → <code>RUN npm ci</code> ต้องรันใหม่ทั้งหมด
        ทั้งที่ <code>package.json</code> ไม่ได้เปลี่ยนเลย รอ npm install ทุกครั้งที่ build น่าเบื่อมาก
      </p>

      <h3>ตัวอย่างที่ถูกต้อง</h3>
      <CodeBlock
        lang="docker"
        title="Dockerfile (แบบที่ควรทำ)"
        code={`FROM node:24-alpine
WORKDIR /app
COPY package*.json ./   # 1. copy แค่ไฟล์รายชื่อ dependencies ก่อน
RUN npm ci              # 2. ติดตั้ง (cache ไว้ตราบใดที่ package.json ไม่เปลี่ยน)
COPY . .                # 3. ค่อย copy โค้ดที่เปลี่ยนบ่อยทีหลัง`}
      />
      <p>
        ตอนนี้แก้โค้ด มีแค่ layer สุดท้ายที่ต้อง build ใหม่ <code>npm ci</code> ใช้ cache เดิม
        จากที่ต้องรอเป็นนาทีเหลือไม่กี่วินาที
      </p>

      <Callout kind="tip">
        <p>
          หลักจำง่ายๆ: <strong>สิ่งที่เปลี่ยนไม่บ่อยไว้บน สิ่งที่เปลี่ยนบ่อยไว้ล่าง</strong> (base image → dependencies →
          source code) ทุก Dockerfile ในคอร์สนี้เรียงตามหลักนี้หมด
        </p>
      </Callout>

      <h2 id="watch">สังเกต cache ตอน build</h2>
      <p>ตอน build จะเห็นคำว่า CACHED หน้าขั้นตอนที่ใช้ cache</p>
      <CodeBlock
        output
        code={` => [1/5] FROM docker.io/library/node:24-alpine              0.0s
 => CACHED [2/5] WORKDIR /app                                  0.0s
 => CACHED [3/5] COPY package*.json ./                         0.0s
 => CACHED [4/5] RUN npm ci --omit=dev                         0.0s
 => [5/5] COPY src ./src                                       0.1s`}
      />

      <h2 id="size">ขนาด image สำคัญไหม</h2>
      <p>สำคัญมาก เพราะ image ที่เล็ก</p>
      <ul>
        <li>push และ pull เร็วกว่า: deploy ไวขึ้น</li>
        <li>กินพื้นที่ disk บน server น้อยกว่า</li>
        <li>มีโปรแกรมที่ไม่จำเป็นน้อยกว่า: ช่องโหว่ด้านความปลอดภัยก็น้อยลง</li>
      </ul>
      <p>
        นี่คือเหตุผลที่เราใช้ <code>-alpine</code> (Linux ตัวจิ๋ว ~8 MB) เป็นฐาน และในบทที่ 9 เราจะใช้
        multi-stage build ลดขนาด image ของ React จากหลักร้อย MB เหลือแค่หลักสิบ
      </p>

      <Recap
        items={[
          'Image = layer read-only ซ้อนกัน, container เพิ่ม layer ที่เขียนได้ไว้บนสุด',
          'ข้อมูลใน container layer หายเมื่อลบ container',
          'layer ไหนเปลี่ยน layer ถัดไปทั้งหมดต้อง build ใหม่',
          'COPY package.json → npm ci → COPY โค้ด เพื่อใช้ cache ให้คุ้ม',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'ถ้าแก้ไฟล์ src/App.jsx แล้ว build ใหม่ (ใช้ Dockerfile แบบที่ถูกต้อง) ขั้นตอนไหนต้องทำใหม่',
    choices: ['ทุกขั้นตอน', 'เฉพาะ COPY . . และขั้นตอนหลังจากนั้น', 'เฉพาะ RUN npm ci', 'ไม่มีขั้นตอนไหนเลย'],
    answer: 1,
    explain: 'layer ก่อนหน้ายังใช้ cache ได้ เพราะ package.json ไม่ได้เปลี่ยน',
  },
  {
    q: 'ไฟล์ที่แอปเขียนลงดิสก์ระหว่างรัน container (ไม่ได้ใช้ volume) จะเป็นยังไงเมื่อลบ container',
    choices: ['ถูกเก็บลง image อัตโนมัติ', 'หายไปพร้อม container', 'ย้ายไปที่ Docker Hub', 'อยู่ในเครื่องเราที่ C:\\'],
    answer: 1,
    explain: 'ไฟล์เหล่านั้นอยู่ใน container layer ซึ่งจะถูกลบไปพร้อม container',
  },
  {
    q: 'ทำไมควร COPY package*.json แยกก่อน COPY . .',
    choices: [
      'เพราะ Docker บังคับ',
      'เพื่อให้ RUN npm ci ใช้ cache ได้เมื่อแค่โค้ดเปลี่ยน',
      'เพื่อให้ image ใหญ่ขึ้น',
      'เพื่อให้ npm ทำงานแบบ offline',
    ],
    answer: 1,
    explain: 'dependencies เปลี่ยนไม่บ่อย แยกไว้ก่อนจะทำให้ไม่ต้อง install ใหม่ทุกครั้งที่แก้โค้ด',
  },
]
