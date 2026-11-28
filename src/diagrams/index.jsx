import { Svg, Box, Arrow, T, Frame } from './kit.jsx'

/* 01: "It works on my machine" ก่อน/หลัง Docker */
export function WorksOnMyMachine() {
  return (
    <Svg w={720} h={340} label="เปรียบเทียบการ deploy แบบไม่มี Docker ซึ่งพังเพราะ version ไม่ตรง กับแบบมี Docker ที่ทำงานเหมือนกันทุกที่">
      <T x={20} y={24} kind="head" size={14}>ก่อนใช้ Docker</T>
      <Box x={20} y={36} w={240} h={100} tone="raised" />
      <T x={38} y={66} kind="head" size={15}>เครื่องของคุณ (Dev)</T>
      <T x={38} y={92}>Node 24 · PostgreSQL 17</T>
      <T x={38} y={114}>Windows 11</T>
      <Arrow points={[[270, 86], [450, 86]]} label="copy โค้ดไปรัน" lx={360} ly={76} />
      <Box x={460} y={36} w={240} h={100} tone="coral" />
      <T x={478} y={66} kind="head" size={15}>Server (Production)</T>
      <T x={478} y={92}>Node 18 · PostgreSQL 14</T>
      <T x={478} y={114}>Ubuntu 22.04</T>
      <T x={580} y={158} kind="coral" anchor="middle">แอปพัง: version ไม่ตรงกัน</T>

      <T x={20} y={186} kind="head" size={14}>หลังใช้ Docker</T>
      <Box x={20} y={198} w={240} h={100} tone="accent" />
      <T x={38} y={228} kind="head" size={15}>Container ของคุณ</T>
      <T x={38} y={254}>แอป + Node 24 + libs ครบ</T>
      <T x={38} y={276}>แพ็กรวมเป็นก้อนเดียว</T>
      <Arrow points={[[270, 248], [450, 248]]} tone="accent" label="ส่ง image ก้อนเดิม" lx={360} ly={238} />
      <Box x={460} y={198} w={240} h={100} tone="teal" />
      <T x={478} y={228} kind="head" size={15}>Server ไหนก็ได้ที่มี Docker</T>
      <T x={478} y={254}>รัน container เดิมเป๊ะ</T>
      <T x={478} y={276}>ไม่ต้องติดตั้ง Node เอง</T>
      <T x={580} y={322} kind="teal" anchor="middle">ทำงานเหมือนกันทุกเครื่อง</T>
    </Svg>
  )
}

/* 02: Container vs VM */
export function ContainerVsVM() {
  const vm = [0, 1, 2]
  return (
    <Svg w={720} h={400} label="Virtual Machine แต่ละตัวมี Guest OS ของตัวเอง ส่วน Container ทุกตัวแชร์ Host OS ผ่าน Docker Engine">
      <T x={180} y={26} anchor="middle" kind="head" size={16}>Virtual Machines</T>
      {vm.map((i) => {
        const x = 20 + i * 110
        return (
          <g key={`vm${i}`}>
            <Frame x={x} y={44} w={100} h={176} tone="plain" />
            <Box x={x + 8} y={56} w={84} h={36} title={`App ${'ABC'[i]}`} tone="accent" size={13.5} />
            <Box x={x + 8} y={98} w={84} h={36} title="Bins/Libs" size={13} />
            <Box x={x + 8} y={140} w={84} h={70} title="Guest OS" sub="หลาย GB" tone="coral" size={13.5} />
          </g>
        )
      })}
      <Box x={20} y={230} w={320} h={38} title="Hypervisor" tone="sun" size={14} />
      <Box x={20} y={274} w={320} h={38} title="Host OS" size={14} />
      <Box x={20} y={318} w={320} h={38} title="Infrastructure (Hardware)" size={14} />
      <T x={180} y={384} anchor="middle">ทุก VM ต้องมี OS ของตัวเอง: หนัก บูตช้า</T>

      <T x={540} y={26} anchor="middle" kind="head" size={16}>Containers</T>
      {vm.map((i) => {
        const x = 380 + i * 110
        return (
          <g key={`ct${i}`}>
            <Frame x={x} y={128} w={100} h={92} tone="teal" />
            <Box x={x + 8} y={140} w={84} h={36} title={`App ${'ABC'[i]}`} tone="accent" size={13.5} />
            <Box x={x + 8} y={180} w={84} h={32} title="Bins/Libs" size={13} />
          </g>
        )
      })}
      <Box x={380} y={230} w={320} h={38} title="Docker Engine" tone="solid" size={14} />
      <Box x={380} y={274} w={320} h={38} title="Host OS (แชร์ kernel ร่วมกัน)" size={14} />
      <Box x={380} y={318} w={320} h={38} title="Infrastructure (Hardware)" size={14} />
      <T x={540} y={384} anchor="middle">แชร์ kernel เดียวกัน: เบา เปิดได้ในไม่กี่วินาที</T>
    </Svg>
  )
}

/* 03: Docker architecture */
export function Architecture() {
  return (
    <Svg w={720} h={330} label="สถาปัตยกรรม Docker: Client สั่งงาน Docker Daemon ซึ่งจัดการ Images และ Containers และดึง/ส่ง image กับ Registry">
      <Box x={20} y={110} w={150} h={70} title="Client" sub="คำสั่ง docker" tone="raised" />
      <T x={30} y={214} kind="mono" size={12.5}>docker build</T>
      <T x={30} y={236} kind="mono" size={12.5}>docker pull</T>
      <T x={30} y={258} kind="mono" size={12.5}>docker run</T>

      <Frame x={210} y={20} w={310} h={290} label="Docker Host (เครื่องที่รัน Docker)" />
      <Box x={230} y={44} w={270} h={46} title="Docker Daemon (dockerd)" tone="solid" size={14.5} />
      <T x={290} y={124} anchor="middle" kind="head" size={14}>Images</T>
      <Box x={238} y={136} w={104} h={36} title="node:24" mono size={13} tone="accent" />
      <Box x={238} y={180} w={104} h={36} title="nginx" mono size={13} tone="accent" />
      <Box x={238} y={224} w={104} h={36} title="my-app" mono size={13} tone="accent" />
      <T x={440} y={124} anchor="middle" kind="head" size={14}>Containers</T>
      <Box x={388} y={136} w={104} h={36} title="my-app #1" mono size={12.5} tone="teal" />
      <Box x={388} y={180} w={104} h={36} title="my-app #2" mono size={12.5} tone="teal" />
      <Box x={388} y={224} w={104} h={36} title="nginx" mono size={12.5} tone="teal" />
      <Arrow points={[[344, 242], [384, 242]]} tone="teal" />
      <T x={365} y={286} anchor="middle" size={12.5}>run image → ได้ container</T>

      <Arrow points={[[172, 132], [226, 76]]} tone="accent" label="API" lx={182} ly={96} />

      <Frame x={560} y={60} w={145} h={190} label="Registry" tone="plain" />
      <Box x={574} y={96} w={117} h={40} title="Docker Hub" tone="raised" size={13.5} />
      <Box x={574} y={146} w={117} h={40} title="GHCR" tone="raised" size={13.5} />
      <T x={632} y={226} anchor="middle" size={12.5}>คลังเก็บ image</T>
      <Arrow points={[[502, 66], [570, 110]]} both tone="ink" label="pull / push" lx={548} ly={58} />
    </Svg>
  )
}

/* 03b: Dockerfile → Image → Container */
export function RecipeAnalogy() {
  return (
    <Svg w={720} h={210} label="Dockerfile เหมือนสูตรอาหาร build ออกมาเป็น Image ซึ่งเหมือนแม่พิมพ์ แล้ว run เป็น Container ได้หลายตัว">
      <Box x={10} y={70} w={160} h={70} title="Dockerfile" sub="สูตรอาหาร (ข้อความ)" tone="raised" />
      <Arrow points={[[174, 105], [246, 105]]} tone="accent" label="build" lx={210} ly={95} />
      <Box x={250} y={70} w={170} h={70} title="Image" sub="แม่พิมพ์ (อ่านอย่างเดียว)" tone="accent" />
      <Arrow points={[[424, 105], [494, 50]]} tone="teal" />
      <Arrow points={[[424, 105], [494, 105]]} tone="teal" label="run" lx={458} ly={96} />
      <Arrow points={[[424, 105], [494, 160]]} tone="teal" />
      <Box x={500} y={28} w={200} h={44} title="Container #1" sub="" tone="teal" size={14} />
      <Box x={500} y={83} w={200} h={44} title="Container #2" tone="teal" size={14} />
      <Box x={500} y={138} w={200} h={44} title="Container #3" tone="teal" size={14} />
      <T x={600} y={202} anchor="middle" size={12.5}>ขนมที่อบออกมา: รันกี่ตัวก็ได้</T>
    </Svg>
  )
}

/* 05: lifecycle */
export function Lifecycle() {
  return (
    <Svg w={720} h={260} label="วงจรชีวิตของ container: create, start, stop, start อีกครั้ง และ rm">
      <Arrow d="M535 98 C535 40 375 40 375 96" tone="accent" label="docker start (อีกครั้ง)" lx={455} ly={36} />
      <Box x={10} y={100} w={100} h={56} title="Image" tone="accent" />
      <Box x={160} y={100} w={110} h={56} title="Created" />
      <Box x={320} y={100} w={110} h={56} title="Running" tone="teal" />
      <Box x={480} y={100} w={110} h={56} title="Stopped" tone="sun" />
      <Box x={636} y={100} w={76} h={56} title="Removed" tone="coral" size={13.5} />
      <Arrow points={[[112, 128], [156, 128]]} />
      <Arrow points={[[272, 128], [316, 128]]} />
      <Arrow points={[[432, 128], [476, 128]]} />
      <Arrow points={[[592, 128], [632, 128]]} />
      <T x={134} y={182} anchor="middle" kind="mono" size={12}>create</T>
      <T x={294} y={182} anchor="middle" kind="mono" size={12}>start</T>
      <T x={454} y={182} anchor="middle" kind="mono" size={12}>stop</T>
      <T x={612} y={182} anchor="middle" kind="mono" size={12}>rm</T>
      <Arrow d="M60 158 C60 240 375 240 375 160" tone="teal" label="docker run = create + start ในคำสั่งเดียว" lx={210} ly={248} />
    </Svg>
  )
}

/* 06: image layers */
export function Layers() {
  const layers = [
    { t: 'FROM node:24-alpine', tag: 'cache', tone: 'plain' },
    { t: 'WORKDIR /app', tag: 'cache', tone: 'plain' },
    { t: 'COPY package*.json ./', tag: 'cache', tone: 'plain' },
    { t: 'RUN npm ci', tag: 'cache', tone: 'plain' },
    { t: 'COPY . .', tag: 'build ใหม่', tone: 'coral' },
  ]
  return (
    <Svg w={720} h={350} label="Image ประกอบด้วย layer ซ้อนกัน แต่ละคำสั่งใน Dockerfile สร้าง 1 layer ด้านบนสุดคือ container layer ที่เขียนได้">
      <Box x={140} y={22} w={340} h={42} title="Container layer (เขียนได้)" tone="ghost" size={14} />
      <T x={500} y={48} kind="teal" size={13}>สร้างตอน run, หายเมื่อลบ container</T>
      {layers
        .slice()
        .reverse()
        .map((l, i) => {
          const y = 78 + i * 48
          return (
            <g key={l.t}>
              <Box x={140} y={y} w={340} h={40} title={l.t} mono size={13.5} tone={l.tone === 'coral' ? 'coral' : 'accent'} />
              <T x={500} y={y + 25} kind={l.tone === 'coral' ? 'coral' : 'teal'} size={13}>
                {l.tag === 'cache' ? 'ใช้ cache เดิม (เร็ว)' : 'โค้ดเปลี่ยน: build แค่ชั้นนี้ขึ้นไป'}
              </T>
            </g>
          )
        })}
      <path className="line" d="M124 80 V310" />
      <path className="line" d="M124 80 H132 M124 310 H132" />
      <T x={110} y={200} anchor="end" size={13}>Image</T>
      <T x={110} y={218} anchor="end" size={13}>(อ่านอย่างเดียว)</T>
      <T x={310} y={340} anchor="middle" size={12.5}>อ่านจากล่างขึ้นบน: คำสั่งแรกใน Dockerfile = layer ล่างสุด</T>
    </Svg>
  )
}

/* 09: multi-stage build */
export function MultiStage() {
  return (
    <Svg w={720} h={320} label="Multi-stage build: stage แรกใช้ Node build โปรเจกต์ แล้ว copy เฉพาะโฟลเดอร์ dist ไปไว้ใน stage สุดท้ายที่เป็น Nginx">
      <Frame x={20} y={20} w={300} h={260} label="Stage 1: build (node:24-alpine)" tone="plain" />
      <Box x={40} y={50} w={260} h={40} title="Node.js + npm" size={14} />
      <Box x={40} y={98} w={260} h={48} title="node_modules/" sub="หลายร้อย MB" size={14} />
      <Box x={40} y={154} w={260} h={40} title="src/ (source code)" size={14} />
      <Box x={40} y={210} w={260} h={52} title="dist/" sub="ผลลัพธ์จาก npm run build" tone="accent" size={14} />

      <Frame x={420} y={20} w={280} h={260} label="Stage 2: final (nginx:1.28-alpine)" tone="teal" />
      <Box x={440} y={50} w={240} h={48} title="Nginx web server" sub="เล็กและเร็ว" size={14} />
      <Box x={440} y={210} w={240} h={52} title="dist/" sub="/usr/share/nginx/html" tone="accent" size={14} />
      <Arrow points={[[302, 236], [436, 236]]} tone="accent" label="COPY --from=build" lx={369} ly={226} />

      <T x={170} y={306} anchor="middle" kind="coral" size={13}>ส่วนนี้ถูกทิ้ง ไม่ติดไปใน image สุดท้าย</T>
      <T x={560} y={306} anchor="middle" kind="teal" size={13}>image สุดท้ายเล็กมาก (~50 MB)</T>
    </Svg>
  )
}

/* 05/08: port mapping */
export function PortMapping() {
  return (
    <Svg w={720} h={230} label="Port mapping: browser เรียก localhost:8080 บนเครื่อง Docker ส่งต่อเข้า port 80 ใน container">
      <Box x={10} y={90} w={150} h={60} title="Browser" sub="localhost:8080" tone="raised" />
      <Frame x={200} y={20} w={510} h={190} label="เครื่องของคุณ (Host)" tone="plain" />
      <Box x={230} y={98} w={90} h={44} title=":8080" mono tone="solid" size={15} />
      <Frame x={410} y={56} w={280} h={134} label="Container" tone="teal" />
      <Box x={430} y={98} w={80} h={44} title=":80" mono tone="solid" size={15} />
      <Box x={540} y={92} w={130} h={56} title="Nginx" sub="ฟังที่ port 80" tone="raised" />
      <Arrow points={[[162, 120], [226, 120]]} tone="accent" />
      <Arrow points={[[322, 120], [426, 120]]} tone="accent" label="-p 8080:80" lx={374} ly={110} />
      <Arrow points={[[512, 120], [536, 120]]} tone="accent" />
      <T x={455} y={232 - 14} anchor="middle" size={12.5}>รูปแบบ: -p [port บน host]:[port ใน container]</T>
    </Svg>
  )
}

/* 11: storage */
export function Storage() {
  return (
    <Svg w={720} h={310} label="สามวิธีเก็บข้อมูลของ container: bind mount, named volume และ tmpfs">
      <Frame x={190} y={14} w={340} h={96} label="Container" tone="teal" />
      <Box x={210} y={50} w={300} h={44} title="/var/lib/postgresql/data" mono size={13.5} tone="raised" />
      <Frame x={10} y={140} w={700} h={156} label="Host" tone="plain" />
      <Box x={30} y={196} w={200} h={80} title="Bind mount" sub="โฟลเดอร์ที่เราเลือกเอง ./src" />
      <Box x={260} y={196} w={200} h={80} title="Named volume" sub="Docker จัดการให้ (db-data)" tone="accent" />
      <Box x={490} y={196} w={200} h={80} title="tmpfs" sub="อยู่ใน RAM หายเมื่อหยุด" tone="sun" />
      <Arrow points={[[300, 96], [130, 192]]} dashed />
      <Arrow points={[[360, 96], [360, 192]]} tone="accent" />
      <Arrow points={[[420, 96], [590, 192]]} dashed />
      <T x={130} y={168} anchor="middle" size={12.5}>เหมาะกับ: dev / hot reload</T>
      <T x={360} y={168} anchor="middle" kind="accent" size={12.5}>เหมาะกับ: database</T>
      <T x={590} y={168} anchor="middle" size={12.5}>เหมาะกับ: ข้อมูลชั่วคราว</T>
    </Svg>
  )
}

/* 11: network */
export function Network() {
  return (
    <Svg w={720} h={250} label="Container ที่อยู่ใน user-defined network เดียวกันเรียกหากันด้วยชื่อได้">
      <Frame x={20} y={20} w={680} h={200} label="network: harbor-net (bridge)" />
      <Box x={60} y={90} w={160} h={70} title="api" sub="container" tone="accent" />
      <Box x={500} y={90} w={160} h={70} title="db" sub="container" tone="accent" />
      <Arrow points={[[224, 125], [496, 125]]} tone="accent" label="เชื่อมต่อไปที่ db:5432" lx={360} ly={114} />
      <Box x={280} y={150} w={160} h={50} title="Docker DNS" sub="db → 172.18.0.3" tone="sun" size={13.5} />
      <T x={360} y={244} anchor="middle" size={12.5}>ไม่ต้องจำ IP: ใช้ชื่อ container/service แทนได้เลย</T>
    </Svg>
  )
}

/* 13: compose architecture */
export function ComposeArch() {
  return (
    <Svg w={720} h={340} label="Docker Compose รัน web, api, db ใน network เดียวกัน db เก็บข้อมูลไว้ใน volume db-data">
      <Box x={10} y={120} w={140} h={64} title="Browser" sub="localhost:5173" tone="raised" />
      <Frame x={180} y={20} w={530} h={300} label="docker compose up: network harbor-notes_default" />
      <Box x={206} y={110} w={140} h={84} title="web" sub="React (Vite) :5173" tone="accent" />
      <Box x={392} y={110} w={140} h={84} title="api" sub="Express :3000" tone="accent" />
      <Box x={574} y={110} w={116} h={84} title="db" sub="Postgres :5432" tone="solid" />
      <Box x={574} y={234} w={116} h={56} title="db-data" sub="named volume" tone="sun" size={14} />
      <Arrow points={[[152, 152], [202, 152]]} tone="accent" />
      <Arrow points={[[348, 152], [388, 152]]} tone="accent" label="/api" lx={368} ly={142} />
      <Arrow points={[[534, 152], [570, 152]]} tone="accent" />
      <Arrow points={[[632, 196], [632, 230]]} dashed both />
      <T x={206} y={240} size={13}>web เรียก api ด้วยชื่อ: http://api:3000</T>
      <T x={206} y={262} size={13}>api เรียก db ด้วยชื่อ: db:5432</T>
      <T x={206} y={290} kind="accent" size={13}>ชื่อ service = hostname ใน network</T>
    </Svg>
  )
}

/* 17: deploy architecture */
export function DeployArch() {
  return (
    <Svg w={720} h={370} label="สถาปัตยกรรมบน VPS: ผู้ใช้เข้าทาง HTTPS ไปที่ Nginx บน host ซึ่ง proxy ต่อไปยัง container web และ api ที่รันด้วย docker compose">
      <Box x={10} y={36} w={140} h={56} title="DNS" sub="A record → IP ของ VPS" tone="raised" size={14} />
      <Box x={10} y={160} w={140} h={66} title="ผู้ใช้" sub="notes.example.com" tone="raised" />
      <Arrow points={[[80, 94], [80, 156]]} dashed label="หา IP" lx={90} ly={130} lanchor="start" />
      <Frame x={180} y={14} w={530} h={340} label="VPS (Ubuntu + Docker)" tone="plain" />
      <Box x={204} y={158} w={146} h={70} title="Nginx (host)" sub=":80 → :443 HTTPS" tone="solid" />
      <Box x={204} y={270} w={146} h={56} title="Certbot" sub="SSL ฟรี Let's Encrypt" tone="sun" size={14} />
      <Arrow points={[[277, 268], [277, 232]]} dashed tone="ink" />
      <Arrow points={[[152, 193], [200, 193]]} tone="accent" label="HTTPS" lx={176} ly={183} />
      <Frame x={380} y={50} w={314} h={290} label="docker compose (prod)" tone="teal" />
      <Box x={398} y={158} w={120} h={70} title="web" sub="127.0.0.1:8080" tone="accent" />
      <Box x={556} y={96} w={120} h={60} title="api" sub="เข้าได้แค่ภายใน" tone="accent" size={14.5} />
      <Box x={556} y={232} w={120} h={60} title="db" sub="+ volume" tone="accent" size={14.5} />
      <Arrow points={[[352, 193], [394, 193]]} tone="accent" />
      <Arrow points={[[520, 180], [552, 132]]} tone="accent" label="/api" lx={520} ly={146} lanchor="end" />
      <Arrow points={[[616, 158], [616, 228]]} tone="accent" />
      <T x={537} y={326} anchor="middle" size={12.5}>เปิดสู่โลกภายนอกแค่ Nginx (port 80/443)</T>
    </Svg>
  )
}

/* 18: CI/CD */
export function Pipeline() {
  const steps = [
    { x: 10, w: 120, t: 'git push', s: 'ขึ้น branch main', tone: 'raised' },
    { x: 160, w: 140, t: 'GitHub Actions', s: 'build image', tone: 'solid' },
    { x: 330, w: 110, t: 'GHCR', s: 'เก็บ image', tone: 'accent' },
    { x: 470, w: 100, t: 'SSH', s: 'เข้า VPS', tone: 'raised' },
    { x: 600, w: 110, t: 'VPS', s: 'pull + up -d', tone: 'teal' },
  ]
  const cmds = ['main', 'docker build', 'docker push', 'ssh-action', 'compose up']
  return (
    <Svg w={720} h={230} label="CI/CD pipeline: git push ไปยัง GitHub Actions build image ส่งขึ้น GHCR แล้ว SSH เข้า VPS เพื่อ pull และรันใหม่">
      <T x={360} y={36} anchor="middle" kind="head" size={14.5}>push ทีเดียว ที่เหลือวิ่งเองอัตโนมัติ</T>
      {steps.map((s, i) => (
        <g key={s.t}>
          <Box x={s.x} y={80} w={s.w} h={72} title={s.t} sub={s.s} tone={s.tone} size={14.5} />
          <T x={s.x + s.w / 2} y={186} anchor="middle" kind="mono" size={12}>{cmds[i]}</T>
          {i < steps.length - 1 && (
            <Arrow points={[[s.x + s.w + 3, 116], [steps[i + 1].x - 4, 116]]} tone="accent" />
          )}
        </g>
      ))}
    </Svg>
  )
}
