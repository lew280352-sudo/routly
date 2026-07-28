import Logo from '../components/Logo.jsx'

export default function Welcome({ role, form, onFinish }) {
  const roleLabel = role === 'driver' ? 'คนขับรถ 🚙' : 'ผู้โดยสาร 🙋'

  const rows = [
    ['บทบาท', roleLabel],
    ['ชื่อ', form.name || '—'],
    ['เพศ', form.gender || 'ไม่ระบุ'],
    ['อายุ', form.age ? `${form.age} ปี` : '—'],
    ['เบอร์โทร', form.phone || '—'],
  ]

  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-14 max-w-md mx-auto">
      <Logo />

      <div className="w-20 h-20 rounded-full border-2 border-forest-300 flex items-center justify-center mt-8 text-3xl">
        {role === 'driver' ? '🚙' : '🙋'}
      </div>

      <h2 className="font-display font-bold text-xl text-gray-800 mt-5">
        ยินดีต้อนรับ, {form.name || 'เพื่อนใหม่'}!
      </h2>
      <p className="text-sm text-gray-500 mt-1 text-center">
        บัญชี{role === 'driver' ? 'คนขับรถ' : 'ผู้โดยสาร'}ของคุณพร้อมใช้งานแล้ว
      </p>

      <div className="w-full mt-6 bg-forest-50 rounded-2xl divide-y divide-forest-100">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between px-5 py-3 text-sm">
            <span className="text-gray-500">{label}</span>
            <span className="font-semibold text-forest-800">{value}</span>
          </div>
        ))}
      </div>

      <button
        onClick={onFinish}
        className="w-full mt-8 bg-forest-800 hover:bg-forest-900 transition-colors text-white font-semibold py-4 rounded-2xl shadow-card"
      >
        เริ่มใช้งาน Roultly
      </button>
    </div>
  )
}
