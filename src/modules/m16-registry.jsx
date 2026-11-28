import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Photo } from '../components/Figure.jsx'
import { Recap, Steps, Step, Table } from '../components/Bits.jsx'

export const meta = {
  num: 16,
  slug: 'registry',
  part: 4,
  title: 'Registry: Docker Hub & GHCR',
  summary: 'ตั้งชื่อ tag ให้เป็นระบบ แล้ว push image ขึ้น registry เพื่อให้ server ดึงไปใช้',
  minutes: 15,
}

export default function Content() {
  return (
    <>
      <h2 id="why">ทำไมต้องมี registry</h2>
      <p>
        ตอนนี้ image ของเราอยู่แค่บนเครื่องเรา server ไม่มีทางเห็น วิธีที่ <strong>ไม่ควรทำ</strong> คือ copy
        source code ไปแล้ว build บน server เพราะ server ต้องมีเครื่องมือ build กิน CPU/RAM และผลลัพธ์อาจไม่เหมือนที่เราเทสต์
      </p>
      <p>
        วิธีที่ถูกคือ <strong>build ครั้งเดียว</strong> แล้วเอา image ไปฝากไว้ที่ <strong>registry</strong>{' '}
        server แค่ <code>pull</code> image ก้อนเดียวกันนั้นลงมารัน
      </p>
      <Photo
        id="cargo-ship-aerial"
        caption="ตู้ที่บรรจุเสร็จจากต้นทาง ถูกส่งไปถึงปลายทางทั้งตู้โดยไม่มีใครเปิดแพ็กใหม่ image ใน registry ก็เช่นกัน"
        alt="ภาพมุมสูงของเรือบรรทุกตู้คอนเทนเนอร์กำลังแล่นอยู่กลางทะเล"
      />

      <h2 id="choose">เลือก registry</h2>
      <Table
        head={['', 'Docker Hub', 'GitHub Container Registry (GHCR)']}
        rows={[
          ['URL', 'docker.io (default)', 'ghcr.io'],
          ['ชื่อ image', <code key="1">username/harbor-web</code>, <code key="2">ghcr.io/username/harbor-web</code>],
          ['Login ด้วย', 'Docker Hub account / access token', 'GitHub Personal Access Token หรือ GITHUB_TOKEN'],
          ['จุดเด่น', 'มาตรฐาน ใครๆ ก็รู้จัก', 'อยู่กับ repo บน GitHub ใช้กับ GitHub Actions ง่ายมาก'],
        ]}
      />
      <p>
        คอร์สนี้ใช้ <strong>GHCR</strong> เพราะในบทที่ 18 GitHub Actions จะ push ขึ้นไปได้เลยโดยไม่ต้องสร้าง token เพิ่ม
      </p>

      <h2 id="tags">ตั้ง tag ให้เป็นระบบ</h2>
      <p>
        image หนึ่งตัวมีได้หลาย tag (เหมือนชื่อเล่นหลายชื่อของคนคนเดียว) แนวทางที่นิยม
      </p>
      <Table
        head={['Tag', 'ใช้ทำอะไร']}
        rows={[
          [<code key="1">latest</code>, 'ตัวล่าสุดของ branch หลัก (สะดวกแต่ไม่ควรใช้อ้างอิงใน production)'],
          [<code key="2">1.4.0</code>, 'เลข version ตาม Semantic Versioning ไม่เปลี่ยนแปลง'],
          [<code key="3">a1b2c3d</code>, 'git commit SHA: รู้เลยว่า image นี้ build จากโค้ดตรงไหน (ใช้ใน CI/CD ของเรา)'],
        ]}
      />
      <Callout kind="tip">
        <p>
          ใช้ <strong>commit SHA</strong> เป็น tag ตอน deploy ทำให้ <strong>rollback</strong> ง่ายมาก
          แค่สั่งรัน tag ของ commit ก่อนหน้า image เก่ายังอยู่ใน registry ครบ
        </p>
      </Callout>

      <h2 id="push-ghcr">Push ขึ้น GHCR ด้วยมือ (ครั้งแรก)</h2>
      <Steps>
        <Step title="สร้าง Personal Access Token">
          <p>
            ที่ GitHub → <strong>Settings → Developer settings → Personal access tokens → Tokens (classic)</strong>{' '}
            สร้าง token ที่มีสิทธิ์ <code>write:packages</code> แล้ว copy เก็บไว้ (เห็นแค่ครั้งเดียว)
          </p>
        </Step>
        <Step title="Login">
          <CodeBlock code={`docker login ghcr.io -u YOUR_GITHUB_USERNAME`} />
          <p>
            ตอนถาม Password ให้วาง <strong>token</strong> (ไม่ใช่รหัสผ่าน GitHub)
          </p>
        </Step>
        <Step title="ติด tag ให้ตรงรูปแบบของ registry">
          <CodeBlock
            code={`docker tag harbor-web ghcr.io/your-github-user/harbor-notes-web:1.0.0\ndocker tag harbor-api ghcr.io/your-github-user/harbor-notes-api:1.0.0`}
          />
          <p>
            <code>docker tag</code> ไม่ได้ copy image แค่ตั้งชื่อเพิ่ม ชื่อ image บน GHCR ต้องเป็น <strong>ตัวพิมพ์เล็ก</strong>{' '}
            ทั้งหมด
          </p>
        </Step>
        <Step title="Push">
          <CodeBlock
            code={`docker push ghcr.io/your-github-user/harbor-notes-web:1.0.0\ndocker push ghcr.io/your-github-user/harbor-notes-api:1.0.0`}
          />
          <p>
            ไปที่หน้า GitHub profile → แท็บ <strong>Packages</strong> จะเห็น image ของเรา
          </p>
        </Step>
      </Steps>

      <Callout kind="note">
        <p>
          package ใหม่บน GHCR จะเป็น <strong>private</strong> เป็นค่าเริ่มต้น ซึ่งดีสำหรับงานจริง แต่หมายความว่า VPS
          ต้อง <code>docker login ghcr.io</code> ก่อนจึงจะ pull ได้ (เราจะทำในบทที่ 17)
        </p>
      </Callout>

      <h2 id="pull">ฝั่ง server ดึงไปใช้</h2>
      <CodeBlock code={`docker pull ghcr.io/your-github-user/harbor-notes-web:1.0.0`} />
      <p>
        ใน compose ฝั่ง production เราเขียนชื่อ image แบบใช้ตัวแปร เพื่อเปลี่ยน tag ได้โดยไม่ต้องแก้ไฟล์
      </p>
      <CodeBlock lang="yaml" code={`web:\n  image: \${IMAGE_PREFIX}-web:\${IMAGE_TAG}`} />

      <h2 id="multi-arch">เรื่องที่มักลืม: CPU architecture</h2>
      <p>
        ถ้าคุณใช้ Mac ชิป Apple Silicon (ARM) image ที่ build บนเครื่องจะเป็น <code>arm64</code> แต่ VPS ส่วนใหญ่เป็น{' '}
        <code>amd64</code> ถ้ารันผิด architecture จะเจอ error <em>exec format error</em> แก้ได้ด้วยการระบุ platform ตอน build
      </p>
      <CodeBlock code={`docker build --platform linux/amd64 -t harbor-api ./api`} />
      <p>หรือให้ GitHub Actions (ซึ่งเป็น amd64) build ให้ ซึ่งเป็นสิ่งที่เราจะทำในบทสุดท้าย</p>

      <Recap
        items={[
          'build ครั้งเดียว push ขึ้น registry แล้ว server pull ไปรัน',
          'ชื่อ image บน GHCR: ghcr.io/owner/name:tag (ตัวพิมพ์เล็ก)',
          'tag ด้วย version หรือ commit SHA เพื่อ rollback ง่าย',
          'login ด้วย token ไม่ใช่รหัสผ่าน',
          'ระวัง arm64 vs amd64 ตอน build บน Mac',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'ทำไมไม่ควร build image บน production server',
    choices: [
      'Docker บน server build ไม่ได้',
      'server ต้องมีเครื่องมือ build กินทรัพยากร และผลลัพธ์อาจไม่ตรงกับที่ทดสอบ',
      'เพราะผิดกฎหมาย',
      'เพราะ registry บังคับ',
    ],
    answer: 1,
    explain: 'build ครั้งเดียวแล้วใช้ image เดียวกันทุกที่ คือหัวใจของการ deploy ด้วย Docker',
  },
  {
    q: 'docker tag harbor-web ghcr.io/me/harbor-notes-web:1.0.0 ทำอะไร',
    choices: ['upload image', 'สร้างชื่อเพิ่มให้ image เดิม', 'build image ใหม่', 'ลบ image เดิม'],
    answer: 1,
    explain: 'docker tag แค่เพิ่มชื่อ (reference) ให้ image ต้อง docker push ถึงจะอัปโหลด',
  },
  {
    q: 'ใช้ git commit SHA เป็น tag มีข้อดีอะไร',
    choices: ['image เล็กลง', 'รู้ว่า image มาจากโค้ดไหน และ rollback ได้ง่าย', 'push เร็วขึ้น', 'ไม่ต้อง login'],
    answer: 1,
    explain: 'แต่ละ commit มี image ของตัวเอง ย้อนกลับก็แค่รัน tag ก่อนหน้า',
  },
]
