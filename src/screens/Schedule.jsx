import { useState } from 'react'
import { ChevronLeft, ChevronRight, Flame, Leaf } from 'lucide-react'
import { regularPairs } from '../data/mockData.js'

const WEEKDAYS = ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา']

// July 2026: 1 Jul 2026 is a Wednesday
const DAYS_IN_MONTH = 31
const FIRST_WEEKDAY_INDEX = 2 // 0=Mon ... Wed=2
const TODAY = 28

const tripDays = new Set([1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 28])

export default function Schedule() {
  const [monthLabel] = useState('กรกฎาคม 2026')

  const cells = []
  for (let i = 0; i < FIRST_WEEKDAY_INDEX; i++) cells.push(null)
  for (let d = 1; d <= DAYS_IN_MONTH; d++) cells.push(d)

  return (
    <div className="px-4 py-5 max-w-md mx-auto">
      <h2 className="font-display font-bold text-xl text-gray-800">ปฏิทินการเดินทาง</h2>
      <p className="text-sm text-gray-500 mt-1">ติดตามการเดินทางประจำและคู่เดินทางของคุณ</p>

      <h3 className="text-sm font-semibold text-gray-500 mt-5 mb-2">คู่เดินทางประจำของคุณ</h3>
      <div className="flex flex-col gap-2.5">
        {regularPairs.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl shadow-card px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-forest-700 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                {p.initials}
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-semibold text-gray-800">
                  {p.name} <span className="text-gray-400 font-normal">· {p.age} ปี · {p.gender}</span>
                </span>
                <span className="block text-xs text-gray-400 mt-0.5">
                  {p.route} · {p.time}
                </span>
              </span>
              <span className="flex items-center gap-1 text-orange-500 text-sm font-semibold flex-shrink-0">
                <Flame size={15} /> {p.streak}
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-2.5 ml-[52px]">
              {WEEKDAYS.map((wd) => (
                <span
                  key={wd}
                  className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center ${
                    p.days.includes(wd) ? 'bg-forest-700 text-white' : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {wd[0]}
                </span>
              ))}
            </div>
            <p className="text-xs text-forest-600 mt-2.5 ml-[52px] flex items-center gap-1">
              <Leaf size={13} /> ลด CO₂ ไปแล้ว {p.totalCo2} kg ด้วยกัน
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-6 mb-2">
        <h3 className="font-semibold text-gray-700">{monthLabel}</h3>
        <div className="flex gap-1">
          <button className="p-1.5 rounded-lg bg-white shadow-card text-gray-400">
            <ChevronLeft size={16} />
          </button>
          <button className="p-1.5 rounded-lg bg-white shadow-card text-gray-400">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-card p-3">
        <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-400 mb-2">
          {WEEKDAYS.map((wd) => (
            <span key={wd}>{wd}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((d, i) =>
            d === null ? (
              <span key={i} />
            ) : (
              <div
                key={i}
                className={`aspect-square rounded-xl flex flex-col items-center justify-center text-sm ${
                  d === TODAY ? 'bg-forest-800 text-white font-semibold' : 'bg-forest-50/60 text-gray-700'
                }`}
              >
                {d}
                {tripDays.has(d) && (
                  <span className={`w-1 h-1 rounded-full mt-0.5 ${d === TODAY ? 'bg-white' : 'bg-forest-400'}`} />
                )}
              </div>
            )
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-card px-4 py-3.5 mt-4 border-l-4 border-forest-500">
        <p className="text-sm font-semibold text-gray-800">วันที่ 28 กรกฎาคม</p>
        <p className="text-xs text-gray-500 mt-1">
          08:15 น. — สุภาพร ใจดี
          <br />
          อนุสาวรีย์ → อโศก · ลด CO₂ 1.8 kg
        </p>
      </div>
    </div>
  )
}
