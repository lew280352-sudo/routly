import { useState } from 'react'
import { ChevronLeft } from 'lucide-react'
import Logo from '../components/Logo.jsx'

export default function PersonalInfo({ role, onBack, onNext }) {
  const [form, setForm] = useState({ name: '', phone: '', age: '', gender: 'ไม่ระบุ' })

  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-10 max-w-md mx-auto">
      <Logo />

      <div className="w-full mt-8 flex items-center gap-2">
        <button onClick={onBack} className="text-gray-500">
          <ChevronLeft size={20} />
        </button>
        <h2 className="font-display font-bold text-lg text-gray-800">ข้อมูลส่วนตัว</h2>
      </div>

      <div className="w-full mt-4 bg-forest-50 text-forest-700 text-sm font-medium px-4 py-2.5 rounded-xl flex items-center gap-2">
        {role === 'driver' ? '🚙' : '🙋'} สมัครในฐานะ{role === 'driver' ? 'คนขับรถ' : 'ผู้โดยสาร'}
      </div>

      <div className="w-full mt-6 flex flex-col gap-5">
        <Field label="ชื่อ-นามสกุล">
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="กรอกชื่อของคุณ"
            className="input"
          />
        </Field>
        <Field label="เบอร์โทรศัพท์">
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="08X-XXX-XXXX"
            className="input"
          />
        </Field>
        <Field label="อายุ">
          <input
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            placeholder="อายุ (ปี)"
            className="input"
          />
        </Field>
        <Field label="เพศ">
          <div className="flex gap-2">
            {['ชาย', 'หญิง', 'ไม่ระบุ'].map((g) => (
              <button
                key={g}
                onClick={() => setForm({ ...form, gender: g })}
                className={`flex-1 py-2.5 rounded-xl font-medium transition-colors ${
                  form.gender === g
                    ? 'bg-forest-800 text-white'
                    : 'bg-white border border-gray-200 text-gray-600'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </Field>
      </div>

      <button
        onClick={() => onNext(form)}
        className="w-full mt-8 bg-forest-800 hover:bg-forest-900 transition-colors text-white font-semibold py-4 rounded-2xl shadow-card"
      >
        ถัดไป — ถ่ายรูป
      </button>

      <style>{`
        .input {
          width: 100%;
          background: white;
          border: 1px solid #eee;
          border-radius: 1rem;
          padding: 0.9rem 1rem;
          font-size: 0.95rem;
        }
        .input:focus { border-color: #3d7f43; }
      `}</style>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-sm text-gray-600 mb-1.5">{label}</span>
      {children}
    </label>
  )
}
