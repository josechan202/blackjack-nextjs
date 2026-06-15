import Link from 'next/link'
import { CountingSystem } from '@/lib/game/counting'

export default function SystemsPage() {
  const systems = CountingSystem.allSystems(6)
  return (
    <div className="min-h-screen bg-green-900 p-6">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-white mb-4">Counting Systems</h1>
        <div className="space-y-2">
          {systems.map(s => (
            <Link key={s.id} href={`/systems/${encodeURIComponent(s.name)}`}
              className="flex justify-between items-center bg-white/10 rounded-xl p-4 text-white hover:bg-white/20 transition-colors">
              <div>
                <p className="font-bold">{s.name}</p>
                <p className="text-sm text-white/60">{s.isBalanced ? 'Balanced' : 'Unbalanced'}</p>
              </div>
              <span>&#8594;</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
