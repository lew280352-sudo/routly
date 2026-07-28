import { useState } from 'react'
import { MapPin, Grid3x3 } from 'lucide-react'

export default function PostRide() {
  const [postAs, setPostAs] = useState('driver')
  const [seats, setSeats] = useState(2)
  const [recurring, setRecurring] = useState(false)
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [posted, setPosted] = useState(false)

  return (
    <div className="px-4 py-5 max-w-md mx-auto">
      <h2 className="font-display font-bold text-xl text-gray-800">ประกาศหารถ</h2>
      <p className="text-sm text-gray-500 mt-1">แชร์เส้นทาง สร้างชุมชนนักเดินทาง</p>

      <div className="mt-4 flex bg-gray-100 rounded-2xl p-1">
        <button
          onClick={() => setPostAs('driver')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-colors ${
            postAs === 'driver' ? 'bg-forest-800 text-white' : 'text-gray-500'
          }`}
        >
          🚙 ฉันเป็นคนขับ
        </button>
        <button
          onClick={() => setPostAs('passenger')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-colors ${
            postAs === 'passenger' ? 'bg-forest-800 text-white' : 'text-gray-500'
          }`}
        >
          🙋 ฉันหาที่นั่ง
        </button>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        <Field label="จุดออกเดินทาง" icon={<MapPin size={16} className="text-sunset" />}>
          <input
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="เช่น อนุสาวรีย์ชัยสมรภูมิ"
            className="input"
          />
        </Field>
        <Field label="จุดหมายปลายทาง" icon={<Grid3x3 size={16} className="text-gray-500" />}>
          <input
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="เช่น อโศก BTS"
            className="input"
          />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="วันที่">
            <input type="date" className="input" />
          </Field>
          <Field label="เวลา">
            <input type="time" className="input" />
          </Field>
        </div>

        <Field label="จำนวนที่นั่งว่าง">
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((n) => (
              <button
                key={n}
                onClick={() => setSeats(n)}
                className={`py-2.5 rounded-xl font-semibold transition-colors ${
                  seats === n ? 'bg-forest-800 text-white' : 'bg-white border border-gray-200 text-gray-600'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </Field>

        <div className="flex items-center justify-between bg-white rounded-xl border border-gray-100 px-4 py-3.5">
          <span>
            <span className="flex items-center gap-1.5 text-sm font-medium text-gray-800">
              🔁 เส้นทางประจำ
            </span>
            <span className="block text-xs text-gray-400 mt-0.5">ระบบจะจับคู่คนที่เดินทางเส้นทางเดิมซ้ำๆ</span>
          </span>
          <button
            onClick={() => setRecurring(!recurring)}
            className={`w-11 h-6 rounded-full flex-shrink-0 flex items-center px-0.5 transition-colors ${
              recurring ? 'bg-forest-600 justify-end' : 'bg-gray-200 justify-start'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-white shadow" />
          </button>
        </div>

        <div className="bg-forest-50 rounded-xl px-4 py-3.5 grid grid-cols-2 gap-y-2 text-xs text-forest-700">
          <span className="font-medium">ระบบจับคู่พิจารณาจาก</span>
          <span />
          <span>✓ อายุและเพศ</span>
          <span>✓ จุดรับ-ส่ง</span>
          <span>✓ เวลาเดินทาง</span>
          <span>✓ คะแนนความปลอดภัย</span>
        </div>
      </div>

      <button
        onClick={() => setPosted(true)}
        disabled={!from || !to}
        className={`w-full mt-5 py-4 rounded-2xl font-semibold transition-colors ${
          from && to ? 'bg-forest-800 text-white' : 'bg-gray-100 text-gray-400'
        }`}
      >
        {posted ? '✓ ประกาศแล้ว' : postAs === 'driver' ? 'ประกาศรับผู้โดยสาร' : 'ประกาศหาคนขับ'}
      </button>

      <style>{`
        .input { width: 100%; background: white; border: 1px solid #eee; border-radius: 0.85rem; padding: 0.8rem 1rem; font-size: 0.9rem; }
        .input:focus { border-color: #3d7f43; }
      `}</style>
    </div>
  )
}

function Field({ label, icon, children }) {
  return (
    <label className="block">
      <span className="flex items-center gap-1.5 text-sm text-gray-600 mb-1.5">
        {icon} {label}
      </span>
      {children}
    </label>
  )
}
