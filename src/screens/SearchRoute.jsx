import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { popularRoutes } from '../data/mockData.js'

export default function SearchRoute({ onSearch }) {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')

  const canSearch = from.trim() && to.trim()

  return (
    <div className="px-4 py-5 max-w-md mx-auto">
      <h2 className="font-display font-bold text-xl text-gray-800">ค้นหาเส้นทาง</h2>
      <p className="text-sm text-gray-500 mt-1">ระบบจับคู่ผู้ร่วมเดินทางที่ใช่สำหรับคุณ</p>

      <div className="mt-4 bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-gray-100">
          <span className="w-2.5 h-2.5 rounded-full border-2 border-forest-500 flex-shrink-0" />
          <input
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="จุดออกเดินทาง"
            className="flex-1 outline-none text-sm"
          />
        </div>
        <div className="flex items-center gap-3 px-4 py-3.5">
          <span className="w-2.5 h-2.5 rounded-full bg-gray-800 flex-shrink-0" />
          <input
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="จุดหมายปลายทาง"
            className="flex-1 outline-none text-sm"
          />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="bg-white rounded-2xl shadow-card px-4 py-3.5 text-sm text-gray-600"
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="bg-white rounded-2xl shadow-card px-4 py-3.5 text-sm text-gray-600"
        />
      </div>

      <button
        disabled={!canSearch}
        onClick={() => onSearch({ from, to })}
        className={`w-full mt-4 py-4 rounded-2xl font-semibold transition-colors ${
          canSearch ? 'bg-forest-800 text-white' : 'bg-gray-100 text-gray-400'
        }`}
      >
        ค้นหารถ
      </button>

      <h3 className="text-sm font-semibold text-gray-500 mt-7 mb-2">เส้นทางยอดนิยม</h3>
      <div className="flex flex-col gap-2.5">
        {popularRoutes.map((r) => (
          <button
            key={r.id}
            onClick={() => {
              setFrom(r.from)
              setTo(r.to)
              onSearch({ from: r.from, to: r.to })
            }}
            className="w-full text-left bg-white rounded-2xl shadow-card px-4 py-3 flex items-center justify-between"
          >
            <span>
              <span className="flex items-center gap-1.5 text-sm font-medium text-gray-800">
                <span className="w-2 h-2 rounded-full bg-forest-500" /> {r.from}
                <span className="text-gray-400">→</span> {r.to}
              </span>
              <span className="block text-xs text-gray-400 mt-1 ml-3.5">
                {r.trips} รอบ · {r.window}
              </span>
            </span>
            <ChevronRight size={18} className="text-gray-300 flex-shrink-0" />
          </button>
        ))}
      </div>
    </div>
  )
}
