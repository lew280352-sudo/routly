import { useState } from 'react'
import Logo from '../components/Logo.jsx'

export default function RoleSelect({ onNext }) {
  const [role, setRole] = useState('passenger')

  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-12 max-w-md mx-auto">
      <Logo />

      <h2 className="font-display font-bold text-xl text-gray-800 mt-10 mb-5 self-start">
        คุณต้องการใช้งานในฐานะ?
      </h2>

      <div className="w-full flex flex-col gap-3">
        <RoleCard
          emoji="🚙"
          title="คนขับรถ"
          subtitle="แชร์เส้นทาง รับผู้โดยสาร ประหยัดค่าน้ำมัน"
          selected={role === 'driver'}
          onClick={() => setRole('driver')}
        />
        <RoleCard
          emoji="🙋"
          title="ผู้โดยสาร"
          subtitle="หารร่วมเดินทาง ประหยัดเวลาและค่าใช้จ่าย"
          selected={role === 'passenger'}
          onClick={() => setRole('passenger')}
        />
      </div>

      <button
        onClick={() => onNext(role)}
        className="w-full mt-10 bg-forest-800 hover:bg-forest-900 transition-colors text-white font-semibold py-4 rounded-2xl shadow-card"
      >
        ถัดไป
      </button>
    </div>
  )
}

function RoleCard({ emoji, title, subtitle, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left flex items-center gap-4 rounded-2xl border-2 px-5 py-4 transition-colors ${
        selected ? 'border-forest-400 bg-forest-50' : 'border-gray-100 bg-white'
      }`}
    >
      <span className="text-2xl">{emoji}</span>
      <span className="flex-1">
        <span className="block font-semibold text-gray-800">{title}</span>
        <span className="block text-sm text-gray-500 mt-0.5">{subtitle}</span>
      </span>
      <span
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
          selected ? 'border-forest-500' : 'border-gray-300'
        }`}
      >
        {selected && <span className="w-2.5 h-2.5 rounded-full bg-forest-500" />}
      </span>
    </button>
  )
}
