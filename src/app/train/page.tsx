import Link from 'next/link'
export default function TrainPage() {
  const drills = [
    { href: '/train/flash', label: 'Flash Drill', desc: 'Tag individual cards quickly' },
    { href: '/train/rc-sprint', label: 'RC Sprint', desc: 'Maintain running count' },
    { href: '/train/tc', label: 'TC Conversion', desc: 'Convert RC to True Count' },
    { href: '/train/exam', label: 'Exam Mode', desc: 'Timed certification' },
  ]
  return (
    <div className="min-h-screen bg-green-900 p-6">
      <div className="max-w-md mx-auto space-y-4">
        <h1 className="text-2xl font-bold text-white">Training</h1>
        {drills.map(d => (
          <Link key={d.href} href={d.href}
            className="block bg-white/10 hover:bg-white/20 rounded-xl p-4 text-white transition-colors">
            <p className="font-bold">{d.label}</p>
            <p className="text-white/60 text-sm">{d.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
