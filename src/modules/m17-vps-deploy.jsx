import Callout from '../components/Callout.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { Diagram, Photo } from '../components/Figure.jsx'
import { Recap, Steps, Step } from '../components/Bits.jsx'
import { DeployArch } from '../diagrams/index.jsx'
import hostNginx from '../../sample-project/deploy/nginx/harbor-notes.conf?raw'

export const meta = {
  num: 17,
  slug: 'vps-deploy',
  part: 5,
  title: 'Deploy บน VPS + Nginx + HTTPS',
  summary: 'เตรียม Ubuntu server ติดตั้ง Docker รันแอปด้วย compose และเปิด HTTPS ฟรีด้วย Let\'s Encrypt',
  minutes: 30,
}

export default function Content() {
  return (
    <>
      <h2 id="overview">ภาพรวมสิ่งที่จะสร้าง</h2>
      <Photo
        id="server-racks"
        caption="VPS คือเครื่อง virtual ที่เช่ารันอยู่ใน data center แบบนี้ เราได้ Ubuntu ทั้งเครื่องมาจัดการเอง"
        alt="ทางเดินระหว่างตู้ rack ของ server ใน data center"
      />
      <Diagram caption="เปิดสู่อินเทอร์เน็ตแค่ Nginx บน host ทุกอย่างที่เหลืออยู่หลังบ้าน" wide>
        <DeployArch />
      </Diagram>
      <p>สิ่งที่ต้องเตรียม</p>
      <ul>
        <li>
          <strong>VPS</strong> Ubuntu 24.04 LTS อย่างน้อย 1 vCPU / 1-2 GB RAM จากผู้ให้บริการไหนก็ได้ (DigitalOcean,
          Vultr, Linode, AWS Lightsail ฯลฯ)
        </li>
        <li>
          <strong>โดเมน</strong> (เช่น <code>notes.example.com</code>) ที่เราตั้ง DNS ได้
        </li>
        <li>
          image ที่ push ขึ้น GHCR แล้วจากบทที่ 16
        </li>
      </ul>
      <Callout kind="note">
        <p>
          ตลอดบทนี้ให้แทน <code>notes.example.com</code> ด้วยโดเมนของคุณ, <code>203.0.113.10</code> ด้วย IP ของ VPS
          และ <code>your-github-user</code> ด้วยชื่อ GitHub ของคุณ
        </p>
      </Callout>

      <h2 id="dns">ขั้นที่ 1: ชี้โดเมนมาที่ VPS</h2>
      <p>
        ไปที่หน้าจัดการ DNS ของผู้ให้บริการโดเมน เพิ่ม <strong>A record</strong>: ชื่อ <code>notes</code> → IP ของ VPS
        แล้วรอสักพัก (ไม่กี่นาทีถึงไม่กี่ชั่วโมง) เช็คได้ด้วย
      </p>
      <CodeBlock code={`nslookup notes.example.com`} />

      <h2 id="server">ขั้นที่ 2: เตรียม server</h2>
      <Steps>
        <Step title="SSH เข้า server">
          <CodeBlock code={`ssh root@203.0.113.10`} />
          <p>
            แนะนำให้ใช้ SSH key แทนรหัสผ่าน (ส่วนใหญ่ผู้ให้บริการให้ใส่ public key ตอนสร้าง VPS ได้เลย)
          </p>
        </Step>
        <Step title="อัปเดตระบบและสร้าง user สำหรับ deploy">
          <CodeBlock
            title="บน server"
            code={`apt update && apt upgrade -y
adduser deploy
usermod -aG sudo deploy
# copy SSH key ของ root ไปให้ user ใหม่
rsync --archive --chown=deploy:deploy ~/.ssh /home/deploy`}
          />
          <p>
            จากนี้ไป logout แล้วเข้าใหม่ด้วย <code>ssh deploy@203.0.113.10</code> ไม่ใช้ root ทำงานประจำวัน
          </p>
        </Step>
        <Step title="เปิด firewall">
          <CodeBlock
            title="บน server"
            code={`sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status`}
          />
          <Callout kind="warn">
            <p>
              ต้อง <code>allow OpenSSH</code> <strong>ก่อน</strong> <code>enable</code> เสมอ ไม่งั้นจะโดนล็อกตัวเองออกจาก server
            </p>
          </Callout>
        </Step>
      </Steps>

      <h2 id="install-docker">ขั้นที่ 3: ติดตั้ง Docker Engine</h2>
      <p>ใช้ apt repository ทางการของ Docker (ได้ทั้ง Engine และ Compose plugin)</p>
      <CodeBlock
        title="บน server"
        code={`# เพิ่ม GPG key และ repository ของ Docker
sudo apt-get install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] \\
  https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "\${UBUNTU_CODENAME:-$VERSION_CODENAME}") stable" | \\
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# ติดตั้ง
sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# ให้ user deploy ใช้ docker ได้โดยไม่ต้อง sudo (logout แล้ว login ใหม่ 1 ครั้ง)
sudo usermod -aG docker deploy`}
      />
      <CodeBlock title="บน server (หลัง login ใหม่)" code={`docker version\ndocker run --rm hello-world`} />
      <Callout kind="tip">
        <p>
          คำสั่งติดตั้งอาจเปลี่ยนเล็กน้อยตามเวลา ถ้าเจอ error ให้เช็คกับหน้า <em>Install Docker Engine on Ubuntu</em> ที่
          docs.docker.com ซึ่งอัปเดตเสมอ
        </p>
      </Callout>

      <h2 id="files">ขั้นที่ 4: ส่งไฟล์ที่จำเป็นขึ้น server</h2>
      <p>
        server <strong>ไม่ต้องมี source code</strong> ต้องการแค่ไฟล์ compose ฝั่ง production, init.sql และ .env
      </p>
      <CodeBlock
        title="บนเครื่องเรา (ในโฟลเดอร์ sample-project)"
        code={`ssh deploy@203.0.113.10 "mkdir -p ~/harbor-notes/db"
scp docker-compose.prod.yml deploy@203.0.113.10:~/harbor-notes/
scp db/init.sql deploy@203.0.113.10:~/harbor-notes/db/`}
      />
      <p>
        แล้วสร้าง <code>.env</code> <strong>บน server</strong> โดยตรง (ความลับไม่ควรเดินทางไปมา)
      </p>
      <CodeBlock
        title="บน server"
        code={`cd ~/harbor-notes
nano .env`}
      />
      <CodeBlock
        lang="ini"
        title="~/harbor-notes/.env"
        code={`DB_USER=harbor
DB_PASSWORD=ใช้รหัสยาวๆ-สุ่มขึ้นมา-อย่าใช้ซ้ำ
DB_NAME=harbor
IMAGE_PREFIX=ghcr.io/your-github-user/harbor-notes
IMAGE_TAG=1.0.0`}
      />
      <CodeBlock title="สุ่มรหัสผ่านดีๆ" code={`openssl rand -base64 32`} />

      <h2 id="run">ขั้นที่ 5: Pull และรัน</h2>
      <CodeBlock
        title="บน server"
        code={`# login GHCR (ใช้ token ที่มีสิทธิ์ read:packages)
docker login ghcr.io -u your-github-user

cd ~/harbor-notes
docker compose -f docker-compose.prod.yml pull
docker compose -f docker-compose.prod.yml up -d
docker compose -f docker-compose.prod.yml ps`}
      />
      <p>ทดสอบจากใน server ว่า container web ตอบได้</p>
      <CodeBlock title="บน server" code={`curl -I http://127.0.0.1:8080\ncurl http://127.0.0.1:8080/api/health`} />

      <h2 id="nginx">ขั้นที่ 6: Nginx บน host เป็นประตูหน้าบ้าน</h2>
      <p>
        ทำไมต้องมี Nginx อีกตัวบน host ทั้งที่ใน container ก็มี? เพราะตัวบน host ทำหน้าที่ <strong>reverse proxy</strong>:
        รับ request จากอินเทอร์เน็ตที่ port 80/443, จัดการ HTTPS certificate และในอนาคตถ้ามีหลายแอปบน server เดียว
        ก็แยกตามโดเมนได้
      </p>
      <CodeBlock title="บน server" code={`sudo apt-get install -y nginx`} />
      <CodeBlock lang="nginx" title="sample-project/deploy/nginx/harbor-notes.conf" code={hostNginx} />
      <CodeBlock
        title="บน server"
        code={`sudo nano /etc/nginx/sites-available/harbor-notes   # วาง config ด้านบน แก้ server_name
sudo ln -s /etc/nginx/sites-available/harbor-notes /etc/nginx/sites-enabled/
sudo nginx -t              # ตรวจ syntax
sudo systemctl reload nginx`}
      />
      <p>
        ตอนนี้เปิด <code>http://notes.example.com</code> ได้แล้ว (ยังเป็น HTTP)
      </p>

      <h2 id="https">ขั้นที่ 7: HTTPS ฟรีด้วย Certbot</h2>
      <CodeBlock
        title="บน server"
        code={`sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d notes.example.com`}
      />
      <p>
        Certbot จะขอ certificate จาก <strong>Let's Encrypt</strong> แล้ว <strong>แก้ config ของ Nginx ให้เอง</strong>{' '}
        (เพิ่ม <code>listen 443 ssl</code> และ redirect จาก HTTP ไป HTTPS) certificate มีอายุ 90 วัน
        และ Certbot ตั้ง timer ต่ออายุอัตโนมัติไว้ให้แล้ว ลองทดสอบได้ด้วย
      </p>
      <CodeBlock title="บน server" code={`sudo certbot renew --dry-run`} />

      <Callout kind="win">
        <p>
          เปิด <code>https://notes.example.com</code> จะเห็นแม่กุญแจบน browser และแอป Harbor Notes ที่รันอยู่บน
          production จริง จาก React บนเครื่องเรามาถึงตรงนี้ได้แล้ว!
        </p>
      </Callout>

      <h2 id="update">อัปเดตเวอร์ชันใหม่ (แบบ manual)</h2>
      <CodeBlock
        title="บน server"
        code={`cd ~/harbor-notes
# แก้ IMAGE_TAG ใน .env เป็นเวอร์ชันใหม่ แล้ว
docker compose -f docker-compose.prod.yml pull
docker compose -f docker-compose.prod.yml up -d
docker image prune -f      # ลบ image เก่าที่ไม่ใช้แล้ว`}
      />
      <p>
        <code>up -d</code> จะสร้างใหม่เฉพาะ container ที่ image เปลี่ยน database ไม่ถูกแตะ และข้อมูลยังอยู่ใน volume
        บทสุดท้ายเราจะให้ GitHub Actions ทำขั้นตอนนี้แทนเราทุกครั้งที่ push
      </p>

      <h2 id="ops">คำสั่งดูแลระบบ</h2>
      <CodeBlock
        title="บน server"
        code={`docker compose -f docker-compose.prod.yml logs -f --tail=100
docker stats                         # CPU/RAM ของแต่ละ container
df -h && docker system df            # พื้นที่ดิสก์
docker compose -f docker-compose.prod.yml exec db \\
  pg_dump -U harbor harbor > ~/backup-$(date +%F).sql   # backup database`}
      />

      <Recap
        items={[
          'ชี้ A record ของโดเมนมาที่ IP ของ VPS',
          'สร้าง user deploy เปิด UFW (OpenSSH, 80, 443) ติดตั้ง Docker จาก repo ทางการ',
          'server มีแค่ compose prod + init.sql + .env ไม่มี source code',
          'Nginx บน host เป็น reverse proxy ไปที่ 127.0.0.1:8080',
          'certbot --nginx ให้ HTTPS ฟรีและต่ออายุอัตโนมัติ',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'ก่อนสั่ง ufw enable ต้องทำอะไรก่อนเสมอ',
    choices: ['ติดตั้ง Docker', 'ufw allow OpenSSH', 'ขอ SSL', 'reboot'],
    answer: 1,
    explain: 'ถ้าไม่ allow SSH ก่อน firewall จะตัดการเชื่อมต่อของเราเองทันที',
  },
  {
    q: 'บน VPS จำเป็นต้องมี source code ของ React หรือไม่',
    choices: [
      'ต้องมี เพื่อ build',
      'ไม่ต้อง แค่ pull image ที่ build แล้วจาก registry',
      'ต้องมีเฉพาะ node_modules',
      'ต้องมีแต่ไม่ต้อง build',
    ],
    answer: 1,
    explain: 'server ใช้ image สำเร็จรูปจาก GHCR ต้องการแค่ไฟล์ compose, init.sql และ .env',
  },
  {
    q: 'คำสั่ง certbot --nginx -d notes.example.com ทำอะไรให้บ้าง',
    choices: [
      'ติดตั้ง Docker',
      'ขอ certificate จาก Let\'s Encrypt และแก้ config Nginx ให้รองรับ HTTPS อัตโนมัติ',
      'สร้างโดเมนใหม่',
      'build image',
    ],
    answer: 1,
    explain: 'Certbot ทั้งขอ cert ทั้งแก้ Nginx และตั้งการต่ออายุให้',
  },
]
