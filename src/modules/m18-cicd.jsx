import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Diagram } from '../components/Figure.jsx'
import { Recap, Explain, Steps, Step, Table } from '../components/Bits.jsx'
import { Pipeline } from '../diagrams/index.jsx'
import workflow from '../../sample-project/.github/workflows/deploy.yml?raw'

export const meta = {
  num: 18,
  slug: 'cicd',
  part: 5,
  title: 'CI/CD ด้วย GitHub Actions',
  summary: 'push โค้ดแล้วระบบ build, push image และ deploy ขึ้น VPS ให้เองอัตโนมัติ',
  minutes: 25,
}

export default function Content() {
  return (
    <>
      <h2 id="goal">เป้าหมาย: push แล้วจบ</h2>
      <p>
        บทที่แล้วเรา deploy ด้วยมือ: build, tag, push, ssh, pull, up ถ้าต้องทำทุกครั้งที่แก้โค้ดคงเหนื่อยและพลาดง่าย
        <strong>CI/CD</strong> (Continuous Integration / Continuous Deployment) คือการให้ระบบทำทุกขั้นตอนนี้แทนเรา
      </p>
      <Diagram caption="ทุกครั้งที่ push ขึ้น main, GitHub Actions จะทำทั้งหมดนี้ให้อัตโนมัติ">
        <Pipeline />
      </Diagram>

      <h2 id="workflow">Workflow ฉบับเต็ม</h2>
      <p>
        GitHub Actions อ่านไฟล์ YAML ในโฟลเดอร์ <code>.github/workflows/</code> ของ repo
      </p>
      <CodeBlock lang="yaml" title="sample-project/.github/workflows/deploy.yml" code={workflow} />
      <Callout kind="note">
        <p>
          ในโปรเจกต์จริง โฟลเดอร์ <code>.github</code> ต้องอยู่ที่ <strong>root ของ repo</strong> ถ้าคุณแยก
          <code>sample-project</code> ออกไปเป็น repo ของตัวเอง โครงสร้างนี้จะถูกต้องพอดี
        </p>
      </Callout>

      <h2 id="explain">อ่านทีละส่วน</h2>
      <h3>Trigger</h3>
      <Explain
        rows={[
          ['on: push: branches: [main]', 'ทำงานทุกครั้งที่มี push (หรือ merge PR) เข้า branch main'],
        ]}
      />
      <h3>Job 1: build</h3>
      <Explain
        rows={[
          ['permissions: packages: write', 'ให้ GITHUB_TOKEN มีสิทธิ์ push image ขึ้น GHCR'],
          ['strategy.matrix', 'รัน job นี้ 2 รอบขนานกัน: รอบ web (./frontend) และรอบ api (./api)'],
          ['Set image name', 'แปลงชื่อ repo เป็นตัวพิมพ์เล็กด้วย ${GITHUB_REPOSITORY,,} เพราะ GHCR บังคับ'],
          ['setup-buildx-action', 'เตรียม BuildKit ตัว build รุ่นใหม่ที่รองรับ cache'],
          ['login-action', 'login GHCR ด้วย GITHUB_TOKEN ที่ GitHub สร้างให้อัตโนมัติ ไม่ต้องตั้งเอง'],
          ['build-push-action', 'build และ push พร้อม 2 tags: latest และ commit SHA'],
          ['cache-from / cache-to: gha', 'เก็บ layer cache ไว้ใน GitHub Actions cache ครั้งต่อไป build เร็วขึ้นมาก'],
        ]}
      />
      <h3>Job 2: deploy</h3>
      <Explain
        rows={[
          ['needs: build', 'รอให้ build ทั้ง 2 image สำเร็จก่อน ถ้า build พัง จะไม่ deploy'],
          ['appleboy/ssh-action', 'SSH เข้า VPS แล้วรันคำสั่งใน script'],
          ['export IMAGE_TAG=${{ github.sha }}', 'บอก compose ให้ใช้ image ของ commit นี้ (ทับค่าใน .env)'],
          ['pull → up -d', 'ดึง image ใหม่ แล้วสร้าง container ใหม่เฉพาะตัวที่เปลี่ยน'],
          ['docker image prune -f', 'ลบ image เก่าที่ไม่ได้ใช้ ไม่ให้ดิสก์เต็ม'],
        ]}
      />

      <h2 id="setup">ตั้งค่าให้ workflow ทำงานได้</h2>
      <Steps>
        <Step title="สร้าง SSH key สำหรับ deploy โดยเฉพาะ">
          <CodeBlock title="บนเครื่องเรา" code={`ssh-keygen -t ed25519 -C "github-actions-deploy" -f deploy_key -N ""`} />
          <p>
            จะได้ 2 ไฟล์: <code>deploy_key</code> (private) และ <code>deploy_key.pub</code> (public)
          </p>
        </Step>
        <Step title="ใส่ public key บน VPS">
          <CodeBlock
            title="บนเครื่องเรา"
            code={`ssh deploy@203.0.113.10 "cat >> ~/.ssh/authorized_keys" < deploy_key.pub`}
          />
        </Step>
        <Step title="เพิ่ม Secrets ใน GitHub repo">
          <p>
            ที่ repo → <strong>Settings → Secrets and variables → Actions → New repository secret</strong>
          </p>
          <Table
            head={['ชื่อ secret', 'ค่า']}
            rows={[
              [<code key="1">VPS_HOST</code>, 'IP ของ VPS เช่น 203.0.113.10'],
              [<code key="2">VPS_USER</code>, 'deploy'],
              [<code key="3">VPS_SSH_KEY</code>, 'เนื้อหาทั้งไฟล์ deploy_key (private key) รวมบรรทัด BEGIN/END'],
            ]}
          />
          <p>
            เสร็จแล้ว <strong>ลบไฟล์ deploy_key ออกจากเครื่อง</strong> หรือเก็บไว้ในที่ปลอดภัย ห้าม commit เด็ดขาด
          </p>
        </Step>
        <Step title="ให้ VPS pull image จาก GHCR ได้">
          <p>
            ถ้า package เป็น private ต้องให้ VPS login ไว้แล้ว (ทำไปในบทที่ 17 ด้วย token ที่มี <code>read:packages</code>)
            Docker จะจำ login ไว้ใน <code>~/.docker/config.json</code> ของ user deploy
          </p>
        </Step>
        <Step title="Push แล้วดูผล">
          <CodeBlock code={`git add .\ngit commit -m "feat: first automated deploy"\ngit push origin main`} />
          <p>
            ไปที่แท็บ <strong>Actions</strong> ของ repo จะเห็น workflow วิ่งทีละขั้น เขียวทั้งหมด = deploy สำเร็จ
          </p>
        </Step>
      </Steps>

      <Callout kind="warn">
        <p>
          Private key ใน <code>VPS_SSH_KEY</code> เข้า server ได้เต็มสิทธิ์ของ user deploy ซึ่งรวมถึงสั่ง docker ได้
          (สิทธิ์ใกล้เคียง root) ใช้ key แยกเฉพาะงานนี้ และถ้าสงสัยว่าหลุดให้ลบบรรทัดนั้นออกจาก{' '}
          <code>authorized_keys</code> ทันที
        </p>
      </Callout>

      <h2 id="rollback">พลาดแล้ว rollback ยังไง</h2>
      <p>
        เพราะทุก image ติด tag เป็น commit SHA การย้อนเวอร์ชันจึงง่ายมาก หา SHA ของ commit ที่ยังดีอยู่จาก{' '}
        <code>git log</code> หรือหน้า Packages บน GitHub แล้ว
      </p>
      <CodeBlock
        title="บน server"
        code={`cd ~/harbor-notes
export IMAGE_TAG=<sha-ของ-commit-ที่ดี>
docker compose -f docker-compose.prod.yml up -d`}
      />
      <p>
        หรือวิธีที่ "สะอาด" กว่าคือ <code>git revert</code> commit ที่มีปัญหาแล้ว push ให้ pipeline deploy ให้ใหม่
      </p>

      <h2 id="next">ไปต่อจากนี้</h2>
      <p>คุณมีพื้นฐานที่ใช้ได้จริงครบแล้ว ถ้าอยากไปต่อ ลองเพิ่มสิ่งเหล่านี้ทีละอย่าง</p>
      <ul>
        <li>
          <strong>เพิ่ม job test</strong> ก่อน build (รัน <code>npm test</code>) ถ้า test พังจะไม่ deploy
        </li>
        <li>
          <strong>Environments + approval</strong> ของ GitHub: ให้คนกดอนุมัติก่อน deploy production
        </li>
        <li>
          <strong>Database migration</strong> อัตโนมัติด้วย Prisma / Knex แทน init.sql
        </li>
        <li>
          <strong>Monitoring</strong>: ดู uptime และ log ด้วยเครื่องมืออย่าง Uptime Kuma (ก็รันใน Docker ได้)
        </li>
        <li>
          <strong>Backup อัตโนมัติ</strong>: cron job รัน pg_dump แล้วส่งไปเก็บที่ object storage
        </li>
      </ul>

      <Callout kind="win" title="จาก Zero ถึง Hero แล้ว!">
        <p>
          จากที่ไม่รู้ว่า container คืออะไร ตอนนี้คุณ dockerize React + API + database ได้ รันทั้งระบบด้วยคำสั่งเดียว
          deploy ขึ้น server จริงพร้อม HTTPS และมี pipeline ที่ deploy ให้เองทุกครั้งที่ push น้องวาฬภูมิใจในตัวคุณมาก
        </p>
      </Callout>

      <Recap
        items={[
          'GitHub Actions อ่าน workflow จาก .github/workflows/*.yml',
          'job build ใช้ matrix สร้าง image web และ api ขนานกัน แล้ว push ขึ้น GHCR',
          'job deploy SSH เข้า VPS แล้ว pull + up -d ด้วย tag = commit SHA',
          'ความลับอยู่ใน GitHub Secrets เท่านั้น',
          'rollback = รัน tag ของ commit ก่อนหน้า',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'needs: build ใน job deploy มีไว้ทำอะไร',
    choices: [
      'ให้ deploy ทำงานก่อน build',
      'ให้ deploy รอจน build สำเร็จ ถ้า build พังจะไม่ deploy',
      'ให้ทำงานขนานกัน',
      'ติดตั้ง Docker',
    ],
    answer: 1,
    explain: 'needs กำหนดลำดับและเงื่อนไข job deploy จะรันก็ต่อเมื่อ build ผ่านแล้ว',
  },
  {
    q: 'private key สำหรับ SSH เข้า VPS ควรเก็บไว้ที่ไหน',
    choices: ['ใน repo โฟลเดอร์ .github', 'ใน GitHub Secrets', 'ใน Dockerfile', 'ใน README'],
    answer: 1,
    explain: 'GitHub Secrets เข้ารหัสไว้และไม่แสดงใน log ห้ามอยู่ในโค้ดเด็ดขาด',
  },
  {
    q: 'deploy เวอร์ชันใหม่แล้วพัง วิธีย้อนกลับที่เร็วที่สุดคือ',
    choices: [
      'ลบ VPS แล้วสร้างใหม่',
      'ตั้ง IMAGE_TAG เป็น SHA ของ commit ก่อนหน้าแล้ว docker compose up -d',
      'docker compose down -v',
      'build image ใหม่บน server',
    ],
    answer: 1,
    explain: 'image เก่ายังอยู่ใน registry ครบ เลือก tag เก่ามารันได้ทันที',
  },
]
