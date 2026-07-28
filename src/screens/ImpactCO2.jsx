import { co2Impact } from '../data/mockData.js'

export default function ImpactCO2() {
  const { totalKg, goalKg, treesEquivalent, monthly, achievements, stats } = co2Impact
  const progressPct = Math.min(100, Math.round((totalKg / goalKg) * 100))
  const maxVal = Math.max(...monthly.map((m) => m.value))

  return (
    <div className="px-4 py-5 max-w-md mx-auto">
      <h2 className="font-display font-bold text-xl text-gray-800">ผลกระทบสิ่งแวดล้อม</h2>
      <p className="text-sm text-gray-500 mt-1">ดูว่าคุณช่วยโลกได้มากแค่ไหน</p>

      <div className="mt-4 bg-forest-900 rounded-2xl px-5 py-6 text-white">
        <p className="text-sm text-forest-200">คุณช่วยโลกลดได้</p>
        <p className="font-display font-extrabold text-4xl mt-1">
          {totalKg} <span className="text-lg font-semibold text-forest-200">kg CO₂</span>
        </p>
        <p className="text-xs text-forest-300 mt-1">
          ตั้งแต่เริ่มใช้งาน · เทียบเท่าปลูกต้นไม้ {treesEquivalent} ต้น
        </p>
        <div className="mt-4">
          <div className="flex justify-between text-xs text-forest-200 mb-1.5">
            <span>เป้าหมาย {goalKg} kg</span>
            <span>{progressPct}%</span>
          </div>
          <div className="w-full h-2 bg-forest-700 rounded-full overflow-hidden">
            <div className="h-full bg-forest-300 rounded-full" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-2xl shadow-card px-4 py-4">
        <p className="text-sm font-semibold text-gray-700 mb-4">CO₂ ที่ลดได้รายเดือน (kg)</p>
        <div className="flex items-end justify-between gap-2 h-32">
          {monthly.map((m, i) => {
            const isLast = i === monthly.length - 1
            const heightPct = (m.value / maxVal) * 100
            return (
              <div key={m.label} className="flex-1 flex flex-col items-center justify-end h-full">
                <span className="text-[11px] text-gray-500 mb-1">{m.value}</span>
                <div
                  className={`w-full rounded-t-md ${isLast ? 'bg-forest-600' : 'bg-forest-100'}`}
                  style={{ height: `${heightPct}%` }}
                />
                <span className="text-[11px] text-gray-400 mt-1.5">{m.label}</span>
              </div>
            )
          })}
        </div>
      </div>

      <h3 className="text-sm font-semibold text-gray-700 mt-5 mb-2">ความสำเร็จ</h3>
      <div className="grid grid-cols-4 gap-2.5">
        {achievements.map((a) => (
          <div
            key={a.id}
            className={`rounded-xl px-2 py-3.5 text-center ${
              a.unlocked ? 'bg-forest-50' : 'bg-gray-50 opacity-50'
            }`}
          >
            <span className="text-xl block">{a.icon}</span>
            <span className="text-[11px] text-gray-600 mt-1 block leading-tight">{a.label}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2.5 mt-5">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl shadow-card px-4 py-4">
            <span className="text-xl">{s.icon}</span>
            <p className="font-semibold text-gray-800 mt-1.5">{s.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
