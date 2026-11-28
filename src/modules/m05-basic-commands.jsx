import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Diagram } from '../components/Figure.jsx'
import { Recap, Table, Steps, Step } from '../components/Bits.jsx'
import { Lifecycle, PortMapping } from '../diagrams/index.jsx'

export const meta = {
  num: 5,
  slug: 'basic-commands',
  part: 1,
  title: 'คำสั่งพื้นฐานที่ใช้ทุกวัน',
  summary: 'run, ps, logs, exec, stop, rm: ลงมือรัน Nginx จริงและเข้าใจวงจรชีวิตของ container',
  minutes: 18,
}

export default function Content() {
  return (
    <>
      <h2 id="lifecycle">วงจรชีวิตของ container</h2>
      <p>
        Container มี "สถานะ" ของมันเหมือนแอปในมือถือ คือถูกสร้าง กำลังทำงาน หยุด และถูกลบ
        คำสั่งเกือบทั้งหมดในบทนี้คือการพา container เดินไปตามวงจรนี้
      </p>
      <Diagram caption="แต่ละคำสั่งพา container ไปยังสถานะถัดไป">
        <Lifecycle />
      </Diagram>

      <h2 id="lab">ลงมือ: รัน web server ตัวแรก</h2>
      <p>เราจะรัน Nginx (web server) ขึ้นมาแล้วเปิดดูใน browser ทำตามทีละขั้นได้เลย</p>

      <Steps>
        <Step title="รัน Nginx แบบ background">
          <CodeBlock code={`docker run -d --name my-web -p 8080:80 nginx:1.28-alpine`} />
          <p>
            Docker จะพิมพ์ <strong>container ID</strong> ยาวๆ ออกมา แปลว่าสำเร็จ ลองเปิด{' '}
            <a href="http://localhost:8080" target="_blank" rel="noreferrer">
              http://localhost:8080
            </a>{' '}
            จะเห็นหน้า <em>Welcome to nginx!</em>
          </p>
        </Step>
        <Step title="ดูว่ามี container อะไรรันอยู่">
          <CodeBlock code={`docker ps`} />
          <CodeBlock
            output
            code={`CONTAINER ID   IMAGE               COMMAND                  STATUS         PORTS                  NAMES
3f2a9c1d8e7b   nginx:1.28-alpine   "/docker-entrypoint.…"   Up 10 seconds  0.0.0.0:8080->80/tcp   my-web`}
          />
          <p>
            ใช้ <code>docker ps -a</code> เพื่อดู <strong>ทั้งหมด</strong> รวมตัวที่หยุดไปแล้วด้วย
          </p>
        </Step>
        <Step title="ดู log">
          <CodeBlock code={`docker logs my-web\ndocker logs -f my-web   # -f = follow ดูแบบ real-time (กด Ctrl+C เพื่อออก)`} />
          <p>refresh หน้า localhost:8080 สักสองสามที จะเห็น access log วิ่งขึ้นมา</p>
        </Step>
        <Step title="เข้าไปข้างใน container">
          <CodeBlock code={`docker exec -it my-web sh`} />
          <p>
            ตอนนี้เราอยู่ <strong>ใน</strong> container แล้ว ลองสำรวจดู
          </p>
          <CodeBlock
            lang="bash"
            title="ใน container"
            code={`ls /usr/share/nginx/html\ncat /etc/os-release\nexit`}
          />
        </Step>
        <Step title="หยุด แล้ว start ใหม่">
          <CodeBlock code={`docker stop my-web\ndocker ps -a        # จะเห็นสถานะ Exited\ndocker start my-web`} />
        </Step>
        <Step title="ลบทิ้ง">
          <CodeBlock code={`docker stop my-web\ndocker rm my-web\n\n# หรือบังคับลบทั้งที่ยังรันอยู่\ndocker rm -f my-web`} />
        </Step>
      </Steps>

      <h2 id="ports">เข้าใจ -p (port mapping)</h2>
      <p>
        Container มี network ของตัวเองแยกจากเครื่องเรา ถ้าไม่ map port เราจะเข้าไม่ได้เลย
        <code>-p 8080:80</code> แปลว่า "ใครเรียก port <strong>8080 บนเครื่องเรา</strong> ให้ส่งต่อไปที่ port{' '}
        <strong>80 ใน container</strong>"
      </p>
      <Diagram caption="ซ้ายคือ port บน host ขวาคือ port ใน container">
        <PortMapping />
      </Diagram>
      <Callout kind="tip">
        <p>
          จำว่า <strong>"ข้างนอก:ข้างใน"</strong> เสมอ ถ้าเจอ error <code>port is already allocated</code>{' '}
          แปลว่ามีโปรแกรมอื่นใช้ port ฝั่งซ้ายอยู่แล้ว ให้เปลี่ยนเป็นเลขอื่น เช่น <code>-p 8081:80</code>
        </p>
      </Callout>

      <h2 id="flags">Flag ที่ใช้บ่อยกับ docker run</h2>
      <Table
        head={['Flag', 'ความหมาย', 'ตัวอย่าง']}
        rows={[
          [<code key="1">-d</code>, 'detached: รันเบื้องหลัง ไม่ค้าง terminal', <code key="1e">-d</code>],
          [<code key="2">--name</code>, 'ตั้งชื่อ container (ไม่งั้น Docker สุ่มชื่อให้)', <code key="2e">--name api</code>],
          [<code key="3">-p</code>, 'map port host:container', <code key="3e">-p 3000:3000</code>],
          [<code key="4">-e</code>, 'ตั้ง environment variable', <code key="4e">-e NODE_ENV=production</code>],
          [<code key="5">-v</code>, 'mount volume หรือโฟลเดอร์ (บทที่ 11)', <code key="5e">-v data:/data</code>],
          [<code key="6">--rm</code>, 'ลบ container ทิ้งอัตโนมัติเมื่อหยุด', <code key="6e">--rm</code>],
          [<code key="7">-it</code>, 'interactive + terminal ใช้เมื่อต้องพิมพ์โต้ตอบ', <code key="7e">-it node:24 sh</code>],
        ]}
      />

      <h2 id="images">จัดการ image</h2>
      <CodeBlock
        code={`docker images               # ดู image ทั้งหมดในเครื่อง
docker pull postgres:17     # ดาวน์โหลด image มาเก็บไว้ก่อน
docker rmi hello-world      # ลบ image (ต้องไม่มี container ใช้อยู่)`}
      />

      <h2 id="cleanup">ทำความสะอาดเครื่อง</h2>
      <p>เล่นไปเรื่อยๆ จะมี container ที่หยุดแล้วและ image เก่าค้างเต็มเครื่อง ใช้คำสั่งนี้เก็บกวาด</p>
      <CodeBlock
        code={`docker container prune   # ลบ container ที่หยุดแล้วทั้งหมด
docker image prune       # ลบ image ที่ไม่มีชื่อ (dangling)
docker system df         # ดูว่า Docker ใช้พื้นที่ไปเท่าไหร่`}
      />
      <Callout kind="warn">
        <p>
          <code>docker system prune -a --volumes</code> จะลบ <strong>ทุกอย่างที่ไม่ได้ใช้</strong> รวมถึง volume
          ที่อาจมีข้อมูล database อยู่ ใช้เฉพาะตอนแน่ใจจริงๆ เท่านั้น
        </p>
      </Callout>

      <h2 id="try-node">ลองเล่น: Node.js โดยไม่ต้องติดตั้ง</h2>
      <p>เปิด Node REPL ใน container ที่จะหายไปเองเมื่อออก</p>
      <CodeBlock code={`docker run -it --rm node:24-alpine node`} />
      <p>
        พิมพ์ <code>process.version</code> แล้ว <kbd>Enter</kbd> จากนั้นกด <kbd>Ctrl</kbd> + <kbd>D</kbd> เพื่อออก
        เครื่องคุณยังสะอาดเหมือนเดิม นี่แหละพลังของ container
      </p>

      <Recap
        items={[
          'docker run = create + start, ใช้ -d รันเบื้องหลัง และ --name ตั้งชื่อ',
          'docker ps / logs / exec -it ใช้ดูสถานะ ดู log และเข้าไปใน container',
          '-p host:container เปิดให้เข้าถึงแอปใน container จากเครื่องเรา',
          'stop → rm เพื่อลบ, ใช้ prune เก็บกวาด แต่ระวังการลบ volume',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'คำสั่ง docker run -p 3000:80 nginx หมายความว่าอะไร',
    choices: [
      'เปิด port 3000 ใน container',
      'ใครเรียก port 3000 บนเครื่องเรา จะถูกส่งไป port 80 ใน container',
      'รัน nginx 3000 ตัว',
      'จำกัด RAM ไว้ที่ 3000 MB',
    ],
    answer: 1,
    explain: 'รูปแบบคือ -p [host]:[container] ข้างนอก:ข้างใน',
  },
  {
    q: 'อยากดู container ทั้งหมดรวมที่หยุดไปแล้ว ใช้คำสั่งไหน',
    choices: ['docker ps', 'docker ps -a', 'docker images', 'docker logs'],
    answer: 1,
    explain: 'docker ps แสดงเฉพาะตัวที่รันอยู่ ต้องเติม -a เพื่อดูทั้งหมด',
  },
  {
    q: 'อยากเปิด shell เข้าไปใน container ชื่อ api ที่กำลังรันอยู่',
    choices: ['docker run -it api sh', 'docker exec -it api sh', 'docker logs api sh', 'docker start api sh'],
    answer: 1,
    explain: 'docker exec ใช้รันคำสั่งใน container ที่รันอยู่แล้ว ส่วน docker run จะสร้าง container ใหม่',
  },
]
