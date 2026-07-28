import Logo from './Logo.jsx'
import { liveStats } from '../data/mockData.js'

export default function TopHeader({ role, seatsLeft }) {
  return (
    <header className="sticky top-0 z-10 bg-white border-b border-forest-100">
      <div className="flex items-center justify-between px-4 py-3">
        <Logo size="sm" showTagline={false} align="start" />
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 bg-marigold/15 text-sunset text-xs font-semibold px-2.5 py-1 rounded-full">
            {role === 'driver' ? '🚙 คนขับรถ' : '🙋 ผู้โดยสาร'}
          </span>
          <span className="w-8 h-8 rounded-full border-2 border-forest-200 flex items-center justify-center text-sm font-semibold text-forest-700">
            {seatsLeft}
          </span>
        </div>
      </div>
      <div className="bg-forest-50 px-4 py-2 flex gap-5 text-xs text-forest-700">
        <span>
          จับคู่วันนี้ <b className="text-forest-800">{liveStats.matchesToday} คู่</b>
        </span>
        <span>
          CO₂ ลดวันนี้ <b className="text-forest-800">{liveStats.co2SavedToday} kg</b>
        </span>
        <span>
          ผู้ใช้ออนไลน์ <b className="text-forest-800">{liveStats.onlineUsers} คน</b>
        </span>
      </div>
    </header>
  )
}
