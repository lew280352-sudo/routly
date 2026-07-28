import { Search, Megaphone, CalendarDays, Leaf } from 'lucide-react'

const items = [
  { key: 'search', label: 'ค้นหา', icon: Search },
  { key: 'post', label: 'ประกาศ', icon: Megaphone },
  { key: 'schedule', label: 'ปฏิทิน', icon: CalendarDays },
  { key: 'impact', label: 'CO₂', icon: Leaf },
]

export default function BottomNav({ active, onChange }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-forest-100 flex justify-around py-2 z-20">
      {items.map(({ key, label, icon: Icon }) => {
        const isActive = active === key
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl transition-colors ${
              isActive ? 'bg-forest-50 text-forest-700' : 'text-gray-400'
            }`}
          >
            <Icon size={20} strokeWidth={isActive ? 2.4 : 2} />
            <span className="text-xs font-medium">{label}</span>
          </button>
        )
      })}
    </nav>
  )
}
