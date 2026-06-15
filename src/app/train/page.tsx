import Link from 'next/link'

const drills = [
  { href: '/train/flash', icon: '⚡', label: 'Flash Drill', desc: 'Tag individual cards quickly', color: 'from-yellow-600/20' },
  { href: '/train/rc-sprint', icon: '🏃', label: 'RC Sprint', desc: 'Maintain running count through a shoe', color: 'from-blue-600/20' },
  { href: '/train/tc', icon: '➗', label: 'TC Conversion', desc: 'Convert RC to True Count', color: 'from-purple-600/20' },
  { href: '/train/exam', icon: '🏆', label: 'Exam Mode', desc: 'Timed certification — Bronze, Silver, Gold', color: 'from-amber-600/20' },
]

export default function TrainPage() {
  return (
    <div className="min-h-screen bg-green-900 p-6">
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl font-bold text-white mb-6">Training</h1>
        <div className="grid grid-cols-2 gap-4">
          {drills.map(d => (
            <Link key={d.href} href={d.href}
              className={`block bg-gradient-to-br ${d.color} to-transparent bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-6 transition-all group`}>
              <div className="text-3xl mb-3">{d.icon}</div>
              <p className="font-bold text-lg text-white group-hover:text-green-400 transition-colors">{d.label}</p>
              <p className="text-white/50 text-sm mt-1">{d.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
