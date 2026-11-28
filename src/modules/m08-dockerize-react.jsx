import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Recap, Explain, Steps, Step } from '../components/Bits.jsx'
import devDockerfile from '../../sample-project/frontend/Dockerfile.dev?raw'
import dockerignore from '../../sample-project/frontend/.dockerignore?raw'
import viteConfig from '../../sample-project/frontend/vite.config.js?raw'

export const meta = {
  num: 8,
  slug: 'dockerize-react',
  part: 2,
  title: 'Dockerize React (Vite) สำหรับ Dev',
  summary: 'รัน React dev server ใน container พร้อม hot reload ที่แก้โค้ดแล้วเห็นผลทันที',
  minutes: 18,
}

export default function Content() {
  return (
    <>
      <h2 id="goal">เป้าหมายของบทนี้</h2>
      <p>
        ทำให้ <code>npm run dev</code> ของ React (Vite) รันอยู่ใน container แทนเครื่องเรา โดยยังได้ประสบการณ์เหมือนเดิม:
        แก้ไฟล์ <code>App.jsx</code> แล้วหน้าเว็บอัปเดตทันที (Hot Module Replacement)
      </p>
      <Callout kind="note">
        <p>
          React มี 2 โหมดที่ต้อง dockerize ต่างกัน: <strong>dev</strong> (Vite dev server, hot reload) ในบทนี้
          และ <strong>production</strong> (build เป็นไฟล์ static แล้ว serve ด้วย Nginx) ในบทถัดไป
        </p>
      </Callout>

      <h2 id="dockerfile">Dockerfile.dev</h2>
      <p>
        เราแยกชื่อไฟล์เป็น <code>Dockerfile.dev</code> เพื่อไม่ให้ปนกับ <code>Dockerfile</code> ของ production
      </p>
      <CodeBlock lang="docker" title="sample-project/frontend/Dockerfile.dev" code={devDockerfile} />
      <Explain
        rows={[
          ['FROM node:24-alpine', 'ใช้ Node เป็นฐาน เพราะ Vite dev server ต้องใช้ Node'],
          ['COPY package*.json ./', 'copy รายชื่อ dependencies ก่อน (เพื่อ cache)'],
          ['RUN npm install', 'ติดตั้งรวม devDependencies (vite, plugin) ด้วย เพราะเป็นโหมด dev'],
          ['COPY . .', 'copy source code ทั้งหมด'],
          ['EXPOSE 5173', 'port default ของ Vite'],
          ['CMD ["npm", "run", "dev"]', 'start dev server'],
        ]}
      />

      <h2 id="host">ต้องให้ Vite ฟังที่ 0.0.0.0</h2>
      <p>
        โดย default Vite จะฟังแค่ที่ <code>localhost</code> ซึ่งใน container หมายถึง <strong>ตัว container เอง</strong>{' '}
        คนข้างนอก (เครื่องเรา) จะเข้าไม่ได้แม้จะ map port แล้ว ต้องสั่งให้ฟังทุก network interface ด้วย{' '}
        <code>--host 0.0.0.0</code> ซึ่งเราใส่ไว้ใน script แล้ว
      </p>
      <CodeBlock lang="json" title="frontend/package.json (บางส่วน)" code={`"scripts": {\n  "dev": "vite --host 0.0.0.0",\n  "build": "vite build"\n}`} />
      <Callout kind="warn">
        <p>
          ถ้าเปิด <code>localhost:5173</code> แล้วเจอ <em>This site can't be reached</em> ทั้งที่ container รันอยู่
          สาเหตุอันดับหนึ่งคือลืม <code>--host 0.0.0.0</code> (Express ของเราก็ listen ที่ <code>0.0.0.0</code>{' '}
          ด้วยเหตุผลเดียวกัน)
        </p>
      </Callout>

      <h2 id="vite-config">vite.config.js</h2>
      <CodeBlock lang="javascript" title="sample-project/frontend/vite.config.js" code={viteConfig} />
      <ul>
        <li>
          <code>watch.usePolling</code>: บน Windows ไฟล์ที่ mount เข้า container บางครั้งไม่ส่งสัญญาณว่า "ไฟล์เปลี่ยน"
          การเปิด polling ให้ Vite คอยเช็คเองทำให้ hot reload ทำงานแน่นอน
        </li>
        <li>
          <code>proxy</code>: ส่ง request <code>/api</code> ต่อไปให้ backend (จะได้ใช้จริงในบทที่ 13)
        </li>
      </ul>

      <h2 id="dockerignore">.dockerignore</h2>
      <CodeBlock lang="bash" title="sample-project/frontend/.dockerignore" code={dockerignore} />

      <h2 id="run">Build และ Run</h2>
      <Steps>
        <Step title="Build image">
          <CodeBlock code={`cd sample-project/frontend\ndocker build -f Dockerfile.dev -t harbor-web-dev .`} />
          <p>
            <code>-f</code> ใช้บอกชื่อ Dockerfile เมื่อไม่ได้ชื่อ <code>Dockerfile</code> ตรงๆ
          </p>
        </Step>
        <Step title="Run แบบธรรมดา">
          <CodeBlock code={`docker run --rm -p 5173:5173 harbor-web-dev`} />
          <p>
            เปิด <code>http://localhost:5173</code> จะเห็นหน้า Harbor Notes (มีข้อความว่าต่อ API ไม่ได้ ปกติ เพราะยังไม่ได้รัน API)
          </p>
          <p>
            แต่ลองแก้ข้อความใน <code>src/App.jsx</code> ดู... <strong>หน้าเว็บไม่เปลี่ยน</strong> เพราะโค้ดถูก copy
            เข้า image ไปตั้งแต่ตอน build แล้ว ไฟล์ใน container กับในเครื่องเราเป็นคนละชุดกัน
          </p>
        </Step>
        <Step title="Run แบบมี hot reload (bind mount)">
          <p>
            ให้ container มองเห็นโฟลเดอร์ในเครื่องเราโดยตรงด้วย <strong>bind mount</strong> (<code>-v</code>)
          </p>
          <CodeBlock
            lang="powershell"
            title="PowerShell (Windows)"
            code={'docker run --rm -p 5173:5173 `\n  -v "${PWD}:/app" `\n  -v /app/node_modules `\n  harbor-web-dev'}
          />
          <CodeBlock
            title="bash (macOS / Linux / WSL)"
            code={`docker run --rm -p 5173:5173 \\\n  -v "$(pwd):/app" \\\n  -v /app/node_modules \\\n  harbor-web-dev`}
          />
          <p>ลองแก้ App.jsx อีกครั้ง คราวนี้หน้าเว็บจะเปลี่ยนทันที</p>
        </Step>
      </Steps>

      <h2 id="node-modules-trick">ทริค -v /app/node_modules</h2>
      <p>
        bind mount <code>{'${PWD}:/app'}</code> จะเอาโฟลเดอร์ทั้งหมดในเครื่องเรา <strong>ไปทับ</strong> /app ใน container
        รวมถึง <code>node_modules</code> ด้วย ถ้าในเครื่องเราไม่มี node_modules (หรือมีแต่เป็นของ Windows) แอปก็จะพัง
      </p>
      <p>
        บรรทัด <code>-v /app/node_modules</code> สร้าง volume เล็กๆ มา <strong>"จอง"</strong> โฟลเดอร์นี้ไว้
        ทำให้ container ใช้ node_modules ที่ติดตั้งไว้ตอน build (เวอร์ชัน Linux) แทนที่จะโดนของจากเครื่องเราทับ
      </p>
      <Callout kind="tip">
        <p>
          คำสั่ง run ยาวๆ แบบนี้จำยาก ในบทที่ 13-14 เราจะย้ายทุกอย่างไปไว้ใน <code>docker-compose.yml</code>{' '}
          แล้วเหลือแค่คำสั่ง <code>docker compose up</code> สั้นๆ
        </p>
      </Callout>

      <Recap
        items={[
          'แยก Dockerfile.dev สำหรับ dev ออกจาก Dockerfile ของ production',
          'dev server ใน container ต้องฟังที่ 0.0.0.0 ไม่งั้นเข้าจากข้างนอกไม่ได้',
          'bind mount -v ${PWD}:/app ทำให้แก้โค้ดแล้วเห็นผลทันที',
          '-v /app/node_modules กันไม่ให้ node_modules ในเครื่องไปทับของใน container',
          'บน Windows เปิด usePolling ให้ hot reload ทำงานชัวร์',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'รัน Vite ใน container แล้ว map port ถูกต้อง แต่เข้า localhost:5173 ไม่ได้ สาเหตุที่น่าจะเป็นที่สุดคือ',
    choices: ['ลืมติดตั้ง React', 'Vite ฟังแค่ localhost ใน container ต้องใช้ --host 0.0.0.0', 'ต้อง restart เครื่อง', 'Port 5173 ใช้ไม่ได้ใน Docker'],
    answer: 1,
    explain: 'localhost ใน container คือตัว container เอง ต้องฟังที่ 0.0.0.0 เพื่อรับ request จากข้างนอก',
  },
  {
    q: 'ทำไมแก้โค้ดแล้วหน้าเว็บไม่เปลี่ยน ถ้ารัน container โดยไม่มี bind mount',
    choices: [
      'เพราะ Vite เสีย',
      'เพราะโค้ดถูก copy เข้า image ตอน build แล้ว container ไม่เห็นไฟล์ใหม่ในเครื่องเรา',
      'เพราะ browser cache',
      'เพราะลืม EXPOSE',
    ],
    answer: 1,
    explain: 'COPY ทำครั้งเดียวตอน build ถ้าอยากให้ container เห็นไฟล์ล่าสุดต้อง bind mount โฟลเดอร์เข้าไป',
  },
  {
    q: '-v /app/node_modules มีไว้ทำอะไร',
    choices: [
      'ลบ node_modules ทิ้ง',
      'กันไม่ให้ bind mount เอา node_modules จากเครื่องเรามาทับของใน container',
      'ติดตั้ง package ใหม่',
      'แชร์ node_modules ขึ้น Docker Hub',
    ],
    answer: 1,
    explain: 'มันจองโฟลเดอร์ node_modules ใน container ไว้เป็น volume แยก จึงไม่ถูกทับ',
  },
]
