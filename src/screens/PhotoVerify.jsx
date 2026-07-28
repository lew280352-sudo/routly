import { useState } from 'react'
import { ChevronLeft, Camera, Check } from 'lucide-react'
import Logo from '../components/Logo.jsx'

export default function PhotoVerify({ onBack, onNext }) {
  const [captured, setCaptured] = useState(false)

  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-10 max-w-md mx-auto">
      <Logo />

      <div className="w-full mt-8 flex items-center gap-2">
        <button onClick={onBack} className="text-gray-500">
          <ChevronLeft size={20} />
        </button>
        <h2 className="font-display font-bold text-lg text-gray-800">ถ่ายรูปใบหน้า</h2>
      </div>

      <p className="text-sm text-gray-500 mt-3 text-center">
        ถ่ายรูปใบหน้าให้ชัดเจน เพื่อยืนยันตัวตน
      </p>

      <button
        onClick={() => setCaptured(true)}
        className="w-full mt-6 aspect-[4/5] rounded-2xl bg-forest-900 flex flex-col items-center justify-center gap-3 relative overflow-hidden"
      >
        {captured ? (
          <>
            <span className="w-16 h-16 rounded-full bg-forest-500 flex items-center justify-center">
              <Check className="text-white" size={30} />
            </span>
            <span className="text-forest-100 text-sm">ถ่ายรูปสำเร็จ</span>
          </>
        ) : (
          <>
            <span className="w-14 h-14 rounded-full bg-forest-700 flex items-center justify-center">
              <Camera className="text-forest-200" size={24} />
            </span>
            <span className="text-forest-200 text-sm">กดเพื่อเปิดกล้อง</span>
          </>
        )}
      </button>

      <button
        onClick={() => onNext()}
        className="w-full mt-6 bg-forest-800 hover:bg-forest-900 transition-colors text-white font-semibold py-4 rounded-2xl shadow-card"
      >
        {captured ? 'ยืนยันและถัดไป' : 'เปิดกล้อง'}
      </button>

      {!captured && (
        <button onClick={() => onNext()} className="mt-4 text-sm text-gray-400 underline">
          ข้ามสำหรับตอนนี้
        </button>
      )}
    </div>
  )
}
