/**
 * น้องวาฬ: mascot ประจำคอร์ส (วาดเอง ไม่ใช่โลโก้ Docker)
 * mood: 'happy' | 'wink' | 'think'
 */
export default function Whale({ size = 64, mood = 'happy', spout = true, className = '', title }) {
  const label = title || 'น้องวาฬ'
  return (
    <svg
      className={`whale ${className}`}
      width={size}
      height={size * 0.8}
      viewBox="0 0 120 96"
      role="img"
      aria-label={label}
    >
      {spout && (
        <g className="whale-spout" fill="none" stroke="var(--whale)" strokeWidth="3" strokeLinecap="round">
          <path d="M70 26 C70 17 64 12 58 10" />
          <path d="M70 26 C70 17 76 12 82 10" />
          <path d="M70 26 V12" />
          <circle cx="55" cy="6" r="2.4" fill="var(--whale)" stroke="none" />
          <circle cx="85" cy="6" r="2.4" fill="var(--whale)" stroke="none" />
          <circle cx="70" cy="4" r="2" fill="var(--whale)" stroke="none" />
        </g>
      )}
      {/* tail */}
      <path
        d="M26 62 C18 60 11 53 8 43 C14 45 19 44 22 40 C23 47 26 52 33 55 Z"
        fill="var(--whale-shade)"
      />
      {/* body */}
      <path
        d="M24 58 C24 39 42 27 66 27 C91 27 108 42 108 60 C108 77 91 86 66 86 C46 86 30 78 24 58 Z"
        fill="var(--whale)"
      />
      {/* belly */}
      <path
        d="M36 72 C48 82 84 86 103 70 C97 81 84 86 66 86 C53 86 43 81 36 72 Z"
        fill="var(--whale-belly)"
      />
      {/* fin */}
      <path d="M58 72 C62 80 70 83 77 81 C73 76 67 72 58 72 Z" fill="var(--whale-shade)" />
      {/* eye */}
      {mood === 'wink' ? (
        <path d="M80 52 q4 -4 8 0" fill="none" stroke="#0e2a3b" strokeWidth="2.6" strokeLinecap="round" />
      ) : (
        <>
          <circle cx="84" cy="52" r="4.4" fill="#0e2a3b" />
          <circle cx="85.6" cy="50.4" r="1.5" fill="#fff" />
        </>
      )}
      {/* cheek */}
      <ellipse cx="93" cy="61" rx="4.2" ry="2.5" fill="#f2906f" opacity="0.55" />
      {/* mouth */}
      {mood === 'think' ? (
        <path d="M89 66 h7" fill="none" stroke="#0e2a3b" strokeWidth="2.2" strokeLinecap="round" />
      ) : (
        <path d="M87 64 q4.5 4 9 0" fill="none" stroke="#0e2a3b" strokeWidth="2.2" strokeLinecap="round" />
      )}
    </svg>
  )
}
