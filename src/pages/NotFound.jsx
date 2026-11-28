import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import Whale from '../components/Whale.jsx'

export default function NotFound() {
  return (
    <div className="page page-narrow notfound">
      <Whale size={120} mood="think" />
      <h1>หลงทะเลซะแล้ว</h1>
      <p>ไม่เจอหน้าที่คุณหา (404) ลองกลับไปเริ่มที่แผนที่คอร์สดูนะ</p>
      <Link to="/" className="btn btn-primary">
        <Compass size={16} aria-hidden /> กลับไปภาพรวมคอร์ส
      </Link>
    </div>
  )
}
