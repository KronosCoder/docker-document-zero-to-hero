import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Recap, Steps, Step } from '../components/Bits.jsx'

export const meta = {
  num: 4,
  slug: 'install',
  part: 1,
  title: 'ติดตั้ง Docker Desktop',
  summary: 'ติดตั้ง Docker บน Windows ด้วย WSL 2 (และ macOS/Linux) แล้วรัน container แรก',
  minutes: 15,
}

export default function Content() {
  return (
    <>
      <h2 id="what">Docker Desktop คืออะไร</h2>
      <p>
        <strong>Docker Desktop</strong> คือแอปที่รวมทุกอย่างไว้ในตัว: Docker Engine (daemon), คำสั่ง{' '}
        <code>docker</code>, Docker Compose และหน้าจอ GUI ให้ดู container ได้ง่ายๆ เหมาะกับเครื่อง dev
        ทั้ง Windows และ macOS
      </p>
      <Callout kind="note">
        <p>
          Docker Desktop ใช้ฟรีสำหรับการใช้งานส่วนตัว การเรียน โปรเจกต์ open source และธุรกิจขนาดเล็ก
          ส่วนบริษัทขนาดใหญ่ต้องซื้อ subscription ควรเช็คเงื่อนไขล่าสุดที่เว็บ Docker ก่อนใช้ในงานบริษัท
          (Docker Engine บน Linux ที่เราจะใช้บน VPS เป็น open source ใช้ได้ฟรี)
        </p>
      </Callout>

      <h2 id="windows">ติดตั้งบน Windows 10/11</h2>
      <Steps>
        <Step title="เช็คว่าเปิด Virtualization แล้ว">
          <p>
            เปิด <strong>Task Manager</strong> (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd>) → แท็บ{' '}
            <strong>Performance</strong> → <strong>CPU</strong> ดูว่า <em>Virtualization: Enabled</em>
            ถ้ายัง Disabled ต้องไปเปิดใน BIOS (มักชื่อ Intel VT-x หรือ AMD-V / SVM)
          </p>
        </Step>
        <Step title="ติดตั้ง WSL 2">
          <p>
            เปิด <strong>PowerShell แบบ Run as Administrator</strong> แล้วพิมพ์
          </p>
          <CodeBlock lang="powershell" code={`wsl --install`} />
          <p>
            คำสั่งนี้จะติดตั้ง WSL 2 พร้อม Ubuntu ให้เลย เสร็จแล้ว <strong>restart เครื่อง</strong> 1 ครั้ง
            ถ้าเคยติดตั้งไว้แล้ว ให้อัปเดตเป็นเวอร์ชันล่าสุดด้วย
          </p>
          <CodeBlock lang="powershell" code={`wsl --update\nwsl --status`} />
        </Step>
        <Step title="ดาวน์โหลดและติดตั้ง Docker Desktop">
          <p>
            ไปที่ <a href="https://docs.docker.com/desktop/setup/install/windows-install/" target="_blank" rel="noreferrer">docs.docker.com</a>{' '}
            ดาวน์โหลด <strong>Docker Desktop for Windows</strong> ตอนติดตั้งให้ติ๊ก{' '}
            <em>Use WSL 2 instead of Hyper-V</em> ไว้
          </p>
        </Step>
        <Step title="เปิด Docker Desktop ครั้งแรก">
          <p>
            เปิดแอป Docker Desktop รอจนไอคอนวาฬที่ taskbar ขึ้นสถานะ <em>Engine running</em> ถ้าระบบถาม
            ให้ใช้ค่า default ไปก่อนได้เลย (ไม่ต้อง login ก็ใช้งานได้)
          </p>
        </Step>
        <Step title="เช็คว่าติดตั้งสำเร็จ">
          <p>เปิด terminal ใหม่ (PowerShell หรือ Windows Terminal) แล้วพิมพ์</p>
          <CodeBlock lang="powershell" code={`docker version\ndocker compose version`} />
          <p>
            ถ้าเห็นทั้งส่วน <strong>Client</strong> และ <strong>Server</strong> แปลว่า Client คุยกับ Daemon ได้แล้ว
          </p>
        </Step>
      </Steps>

      <Callout kind="tip">
        <p>
          ใน Docker Desktop → <strong>Settings → Resources → WSL integration</strong> เปิดให้ distro Ubuntu ด้วย
          จะได้ใช้คำสั่ง <code>docker</code> ได้ทั้งใน PowerShell และใน Ubuntu (WSL)
        </p>
      </Callout>

      <h2 id="mac-linux">macOS และ Linux</h2>
      <ul>
        <li>
          <strong>macOS</strong>: ดาวน์โหลด Docker Desktop for Mac ให้ตรงกับชิป (Apple Silicon หรือ Intel) แล้วลากใส่
          Applications ได้เลย
        </li>
        <li>
          <strong>Linux (Ubuntu)</strong>: ติดตั้ง Docker Engine ตรงๆ ได้เลยโดยไม่ต้องมี Desktop
          เราจะทำขั้นตอนนี้แบบละเอียดในบทที่ 17 ตอนเตรียม VPS
        </li>
      </ul>

      <h2 id="hello">Container แรกของคุณ</h2>
      <p>ได้เวลาทักทายโลกแบบ Docker แล้ว พิมพ์คำสั่งนี้</p>
      <CodeBlock code={`docker run hello-world`} />
      <CodeBlock
        output
        code={`Unable to find image 'hello-world:latest' locally
latest: Pulling from library/hello-world
Digest: sha256:...
Status: Downloaded newer image for hello-world:latest

Hello from Docker!
This message shows that your installation appears to be working correctly.

To generate this message, Docker took the following steps:
 1. The Docker client contacted the Docker daemon.
 2. The Docker daemon pulled the "hello-world" image from the Docker Hub.
 3. The Docker daemon created a new container from that image ...
 4. The Docker daemon streamed that output to the Docker client ...`}
      />
      <p>
        สังเกตว่าข้อความที่ Docker พิมพ์ออกมา <strong>ตรงกับลำดับที่เราเรียนในบทที่ 3 เป๊ะ</strong>: Client
        คุยกับ Daemon → ไม่เจอ image ในเครื่องเลย pull จาก Docker Hub → สร้าง container → ส่ง output กลับมา
      </p>

      <Callout kind="win">
        <p>
          ถ้าเห็น <strong>Hello from Docker!</strong> แปลว่าเครื่องคุณพร้อมแล้ว ต่อไปเราจะมาเล่นกับ container
          จริงจังกัน
        </p>
      </Callout>

      <h2 id="troubleshoot">ติดปัญหาตอนติดตั้ง</h2>
      <ul>
        <li>
          <strong>WSL 2 installation is incomplete</strong>: รัน <code>wsl --update</code> ใน PowerShell (Admin)
          แล้วเปิด Docker Desktop ใหม่
        </li>
        <li>
          <strong>Virtualization support not detected</strong>: ยังไม่ได้เปิด VT-x / AMD-V ใน BIOS
        </li>
        <li>
          <strong>docker: command not found</strong> ใน WSL: เปิด WSL integration ใน Settings ของ Docker Desktop
        </li>
        <li>
          <strong>Docker Desktop ค้างที่ Starting</strong>: ลอง Quit แล้วเปิดใหม่ หรือ restart เครื่อง
        </li>
      </ul>

      <Recap
        items={[
          'Docker Desktop = Engine + CLI + Compose + GUI รวมในแอปเดียว',
          'บน Windows ต้องเปิด Virtualization และติดตั้ง WSL 2 ก่อน',
          'docker version ต้องเห็นทั้ง Client และ Server',
          'docker run hello-world คือการทดสอบว่าทุกอย่างพร้อมใช้งาน',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'คำสั่งใดใช้ติดตั้ง WSL 2 บน Windows',
    choices: ['docker install wsl', 'wsl --install', 'npm install wsl', 'apt install docker'],
    answer: 1,
    explain: 'wsl --install (รันใน PowerShell แบบ Admin) จะติดตั้ง WSL 2 พร้อม Ubuntu ให้',
  },
  {
    q: 'ถ้า docker version แสดงแค่ส่วน Client แต่ Server error แปลว่าอะไร',
    choices: ['ติดตั้งผิด version', 'Daemon ยังไม่ทำงาน ต้องเปิด Docker Desktop', 'อินเทอร์เน็ตหลุด', 'ต้อง login Docker Hub ก่อน'],
    answer: 1,
    explain: 'Client ติดตั้งแล้วแต่คุยกับ Daemon ไม่ได้ ส่วนใหญ่เพราะยังไม่ได้เปิด Docker Desktop',
  },
  {
    q: 'ตอนรัน docker run hello-world ครั้งแรก ทำไมมีข้อความ "Unable to find image locally"',
    choices: [
      'เพราะติดตั้งพัง',
      'เพราะยังไม่มี image ในเครื่อง Docker เลยไป pull จาก Docker Hub ให้',
      'เพราะต้องเขียน Dockerfile ก่อน',
      'เพราะ hello-world ไม่มีอยู่จริง',
    ],
    answer: 1,
    explain: 'ครั้งแรก image ยังไม่อยู่ในเครื่อง Docker จะ pull จาก registry ให้อัตโนมัติ ครั้งต่อไปจะเร็วขึ้น',
  },
]
