export default function Logo({ size = 'md', showTagline = true, align = 'center' }) {
  const boxSize = size === 'sm' ? 'w-9 h-9' : 'w-16 h-16'
  const titleSize = size === 'sm' ? 'text-lg' : 'text-3xl'

  return (
    <div className={`flex flex-col ${align === 'center' ? 'items-center' : 'items-start'}`}>
      <div className={`flex items-center gap-2 ${size === 'sm' ? 'flex-row' : 'flex-col'}`}>
        <div className={`${boxSize} rounded-2xl bg-forest-800 flex items-center justify-center shadow-card`}>
          <svg viewBox="0 0 64 64" className={size === 'sm' ? 'w-5 h-5' : 'w-9 h-9'} fill="none">
            <path
              d="M32 46C32 46 20 40 20 26C20 18 26 14 34 14C34 14 38 22 34 30C31.5 35 32 46 32 46Z"
              fill="#8fbd92"
            />
            <path
              d="M32 46C32 46 44 40 44 26C44 20 40 17 34 17"
              stroke="#3d7f43"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>
        </div>
        <h1 className={`font-display font-extrabold text-forest-800 ${titleSize}`}>Roultly</h1>
      </div>
      {showTagline && (
        <p className="text-forest-500/70 text-sm mt-1">เดินทางด้วยกัน ลดโลกร้อน</p>
      )}
    </div>
  )
}
