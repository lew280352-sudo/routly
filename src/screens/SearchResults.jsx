import { useState, useMemo } from 'react'
import { ChevronLeft, ChevronDown, Share2 } from 'lucide-react'
import { drivers as driversData } from '../data/mockData.js'

const TABS = [
  { key: 'match', label: 'เหมาะสม' },
  { key: 'fast', label: 'เวลาเร็วสุด' },
  { key: 'seats', label: 'ที่นั่งมาก' },
]

export default function SearchResults({ route, onBack, onBooked }) {
  const [tab, setTab] = useState('match')
  const [expandedId, setExpandedId] = useState(driversData[0].id)
  const [bookedId, setBookedId] = useState(null)

  const sorted = useMemo(() => {
    const list = [...driversData]
    if (tab === 'match') return list.sort((a, b) => b.score - a.score)
    if (tab === 'fast') return list.sort((a, b) => a.time.localeCompare(b.time))
    if (tab === 'seats') return list.sort((a, b) => b.seatsAvailable - a.seatsAvailable)
    return list
  }, [tab])

  return (
    <div className="px-4 py-5 max-w-md mx-auto">
      <h2 className="font-display font-bold text-xl text-gray-800">ค้นหาเส้นทาง</h2>
      <p className="text-sm text-gray-500 mt-1">ระบบจับคู่ผู้ร่วมเดินทางที่ใช่สำหรับคุณ</p>

      <button onClick={onBack} className="flex items-center gap-1 text-sm text-gray-500 mt-4">
        <ChevronLeft size={16} /> แก้ไขเส้นทาง
      </button>

      <div className="mt-2 bg-forest-900 text-white rounded-2xl px-4 py-3 flex items-center justify-between text-sm">
        <span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-forest-300" /> {route.from}
          </span>
          <span className="flex items-center gap-1.5 mt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-white" /> {route.to}
          </span>
        </span>
        <span className="text-right text-forest-200 text-xs">
          วันนี้
          <br />6 รอบ
        </span>
      </div>

      <div className="mt-4 flex bg-gray-100 rounded-2xl p-1">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
              tab === t.key ? 'bg-forest-800 text-white' : 'text-gray-500'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2.5 mt-4">
        {sorted.map((d) => {
          const isExpanded = expandedId === d.id
          const isBooked = bookedId === d.id
          return (
            <div key={d.id} className="bg-white rounded-2xl shadow-card overflow-hidden">
              <button
                onClick={() => setExpandedId(isExpanded ? null : d.id)}
                className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
              >
                <span className="w-11 h-11 rounded-xl bg-forest-50 flex items-center justify-center text-lg flex-shrink-0">
                  {d.recurring ? '🔁' : '🚗'}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-semibold text-gray-800 text-sm">{d.name}</span>
                    {d.recommended && (
                      <span className="text-[11px] bg-forest-100 text-forest-700 px-1.5 py-0.5 rounded-full font-medium">
                        แนะนำ
                      </span>
                    )}
                    {d.recurring && (
                      <span className="text-[11px] bg-blue-50 text-blue-500 px-1.5 py-0.5 rounded-full font-medium">
                        ประจำ
                      </span>
                    )}
                  </span>
                  <span className="block text-xs text-gray-400 mt-0.5">
                    {d.time} · {d.age} ปี · {d.gender} · ว่าง {d.seatsAvailable} ที่นั่ง
                  </span>
                  <span className="block text-xs text-forest-500 mt-0.5">
                    🌿 ลด {d.co2Saved} kg CO₂
                  </span>
                </span>
                <span className="flex flex-col items-center gap-1 flex-shrink-0">
                  <span className="w-11 h-11 rounded-full border-2 border-forest-400 flex items-center justify-center text-xs font-bold text-forest-700">
                    {d.score}%
                  </span>
                  <ChevronDown
                    size={14}
                    className={`text-gray-300 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                  />
                </span>
              </button>

              {isExpanded && (
                <div className="px-4 pb-4">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {d.tags.map((t) => (
                      <span key={t} className="text-xs bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-full text-gray-500">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <StatBox label="ออกเดินทาง" value={d.time} />
                    <StatBox label="ที่นั่งว่าง" value={`${d.seatsAvailable} ที่`} />
                    <StatBox label="คะแนน" value={`${d.score}%`} />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setBookedId(d.id)
                        onBooked && onBooked(d)
                      }}
                      className="flex-1 bg-forest-800 hover:bg-forest-900 text-white font-semibold py-3 rounded-xl transition-colors"
                    >
                      {isBooked ? '✓ จองแล้ว' : 'จองที่นั่งนี้'}
                    </button>
                    <button className="w-12 flex items-center justify-center border border-gray-200 rounded-xl text-gray-500">
                      <Share2 size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function StatBox({ label, value }) {
  return (
    <div className="bg-gray-50 rounded-xl px-2 py-2.5 text-center">
      <span className="block text-sm font-semibold text-gray-800">{value}</span>
      <span className="block text-[11px] text-gray-400 mt-0.5">{label}</span>
    </div>
  )
}
