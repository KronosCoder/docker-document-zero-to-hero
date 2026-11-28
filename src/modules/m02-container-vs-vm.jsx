import Callout from '../components/Callout.jsx'
import { Diagram } from '../components/Figure.jsx'
import { Recap, Table } from '../components/Bits.jsx'
import { ContainerVsVM } from '../diagrams/index.jsx'

export const meta = {
  num: 2,
  slug: 'container-vs-vm',
  part: 1,
  title: 'Container vs Virtual Machine',
  summary: 'container ต่างจาก VM ยังไง ทำไมถึงเบาและเร็วกว่ามาก',
  minutes: 12,
}

export default function Content() {
  return (
    <>
      <h2 id="isolation">เป้าหมายเดียวกัน: แยกแอปออกจากกัน</h2>
      <p>
        ก่อนจะมี container โลกเราใช้ <strong>Virtual Machine (VM)</strong> เพื่อแยกแอปแต่ละตัวออกจากกันมานานแล้ว
        ทั้ง VM และ container มีเป้าหมายเดียวกันคือ <strong>isolation</strong>: ให้แต่ละแอปมีพื้นที่ของตัวเอง
        ไม่ไปรบกวนกัน แต่ <strong>วิธีการ</strong> ต่างกันมาก
      </p>

      <Diagram caption="VM จำลองทั้งเครื่องรวม OS ส่วน container แชร์ kernel ของ Host OS ร่วมกัน" wide>
        <ContainerVsVM />
      </Diagram>

      <h2 id="vm">Virtual Machine ทำงานยังไง</h2>
      <p>
        VM คือการ <strong>จำลองคอมพิวเตอร์ทั้งเครื่อง</strong> ด้วยซอฟต์แวร์ที่เรียกว่า <strong>Hypervisor</strong>{' '}
        (เช่น VirtualBox, VMware, Hyper-V) VM แต่ละตัวจะมี
      </p>
      <ul>
        <li>CPU, RAM, ดิสก์ จำลองของตัวเอง</li>
        <li>
          <strong>Guest OS เต็มตัว</strong> (เช่น Ubuntu ทั้งระบบ) ซึ่งกินพื้นที่หลาย GB
        </li>
        <li>ต้อง boot OS ทุกครั้งที่เปิด ใช้เวลาเป็นนาที</li>
      </ul>
      <p>
        ถ้าอยากรัน 3 แอปแยกกัน ก็ต้องมี 3 OS ซ้อนอยู่บนเครื่องเดียว เปลืองทรัพยากรมาก
        เหมือนอยากแยกห้องให้ลูก 3 คนแต่ดันสร้างบ้าน 3 หลังแทน
      </p>

      <h2 id="container">Container ทำงานยังไง</h2>
      <p>
        Container ไม่จำลองทั้งเครื่อง แต่ใช้ความสามารถของ <strong>Linux kernel</strong> ที่ชื่อว่า
      </p>
      <ul>
        <li>
          <strong>Namespaces</strong>: ทำให้ process ใน container มองเห็นแค่ของของตัวเอง (process, network,
          ไฟล์) เหมือนอยู่คนเดียวในเครื่อง
        </li>
        <li>
          <strong>cgroups</strong> (control groups): จำกัดว่า container นี้ใช้ CPU และ RAM ได้เท่าไหร่
        </li>
      </ul>
      <p>
        ผลคือ container เป็นแค่ <strong>process ธรรมดาบนเครื่อง</strong> ที่ถูกขังอยู่ในห้องของตัวเอง
        ทุก container <strong>แชร์ kernel เดียวกัน</strong> กับ Host จึงไม่ต้องมี OS ซ้อน เบาและเปิดได้ในเสี้ยววินาที
        เทียบกับตัวอย่างเดิมก็คือ บ้านหลังเดียวแต่กั้นเป็น 3 ห้อง
      </p>

      <Callout kind="tip">
        <p>
          image ของ container มักมี "ไฟล์ระบบ" ของ Linux distro ติดมาด้วย (เช่น Alpine ขนาด ~8 MB)
          แต่นั่นเป็นแค่ไฟล์ library และเครื่องมือพื้นฐาน <strong>ไม่ใช่ kernel</strong> ไม่ต้อง boot อะไรทั้งนั้น
        </p>
      </Callout>

      <h2 id="compare">เปรียบเทียบแบบตัวต่อตัว</h2>
      <Table
        head={['', 'Virtual Machine', 'Container']}
        rows={[
          ['ขนาด', 'หลาย GB (มี OS เต็มตัว)', 'หลาย MB ถึงหลักร้อย MB'],
          ['เวลาเปิด', 'หลักนาที (ต้อง boot OS)', 'หลักวินาทีหรือน้อยกว่า'],
          ['Kernel', 'แต่ละ VM มี kernel ของตัวเอง', 'แชร์ kernel ของ Host'],
          ['Isolation', 'แข็งแรงมาก (แยกถึงระดับ hardware)', 'ดี แต่ยังแชร์ kernel ร่วมกัน'],
          ['รันบนเครื่องเดียวได้', 'ไม่กี่ตัว', 'หลายสิบถึงหลายร้อยตัว'],
          ['เหมาะกับ', 'รัน OS ต่างชนิด, งานที่ต้องแยกขาดจริงๆ', 'แพ็กและ deploy แอป, microservices'],
        ]}
      />

      <h2 id="windows-mac">อ้าว แล้วบน Windows กับ Mac ล่ะ</h2>
      <p>
        ถ้า container ต้องใช้ Linux kernel แล้วเครื่อง Windows หรือ Mac รันได้ยังไง? คำตอบคือ{' '}
        <strong>Docker Desktop แอบสร้าง Linux VM ตัวเล็กๆ ไว้ให้</strong> แล้วรัน container ทั้งหมดในนั้น
      </p>
      <ul>
        <li>
          บน Windows ใช้ <strong>WSL 2</strong> (Windows Subsystem for Linux) ซึ่งมี Linux kernel จริงของ Microsoft
        </li>
        <li>บน macOS ใช้ VM เบาๆ ผ่าน Apple Virtualization Framework</li>
        <li>บน Linux ไม่ต้องมี VM เลย container รันบน kernel ของเครื่องตรงๆ</li>
      </ul>
      <Callout kind="note">
        <p>
          นี่คือเหตุผลที่บน server จริง (Linux) Docker เร็วกว่าบนเครื่อง dev ของเรานิดหน่อย
          และเป็นเหตุผลที่บทที่ 4 ต้องเปิดใช้ WSL 2 ก่อนติดตั้ง Docker Desktop
        </p>
      </Callout>

      <h2 id="not-replace">Container ไม่ได้มาแทน VM ทั้งหมด</h2>
      <p>
        ในโลกจริงสองอย่างนี้ <strong>ทำงานร่วมกัน</strong> บ่อยมาก VPS ที่เราจะเช่าในภาค 5 เองก็คือ VM ตัวหนึ่ง
        แล้วเราก็ไปติดตั้ง Docker เพื่อรัน container หลายตัวอยู่ข้างในอีกที
      </p>

      <Recap
        items={[
          'VM จำลองทั้งเครื่องรวม Guest OS: แยกขาดดีแต่หนักและช้า',
          'Container เป็น process ที่ถูกแยกด้วย namespaces + cgroups และแชร์ kernel ของ Host',
          'Container เบา (MB) เปิดเร็ว (วินาที) รันได้ทีละมากๆ',
          'บน Windows/Mac, Docker Desktop รัน Linux VM เล็กๆ (เช่น WSL 2) ไว้ให้เบื้องหลัง',
        ]}
      />
    </>
  )
}

export const quiz = [
  {
    q: 'ทำไม container ถึงเปิดได้เร็วกว่า VM มาก',
    choices: [
      'เพราะ container ใช้ CPU แรงกว่า',
      'เพราะ container ไม่ต้อง boot OS ใหม่ แชร์ kernel ของ Host',
      'เพราะ container ไม่มีไฟล์อะไรเลย',
      'เพราะ container รันบน cloud เท่านั้น',
    ],
    answer: 1,
    explain: 'Container เป็นแค่ process ที่ถูกแยกพื้นที่ จึงไม่ต้อง boot OS เหมือน VM',
  },
  {
    q: 'ความสามารถของ Linux kernel ที่ใช้ "จำกัด CPU/RAM" ของ container คืออะไร',
    choices: ['Namespaces', 'cgroups', 'Hypervisor', 'WSL'],
    answer: 1,
    explain: 'cgroups ใช้จำกัดทรัพยากร ส่วน namespaces ใช้แยกสิ่งที่ process มองเห็น',
  },
  {
    q: 'Docker Desktop บน Windows รัน Linux container ได้เพราะอะไร',
    choices: [
      'Windows มี Linux kernel อยู่แล้วตั้งแต่แรก',
      'มันแปลง container เป็นโปรแกรม .exe',
      'มันใช้ WSL 2 ซึ่งมี Linux kernel จริงรันอยู่เบื้องหลัง',
      'รันไม่ได้ ต้องใช้ Linux เท่านั้น',
    ],
    answer: 2,
    explain: 'WSL 2 คือ Linux VM เบาๆ ที่ Docker Desktop ใช้เป็นที่รัน container',
  },
]
