import { CountingSystem } from '@/lib/game/counting'
import { Rank } from '@/lib/game/types'

export default async function SystemDetailPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const decodedName = decodeURIComponent(name)
  const system = CountingSystem.allSystems(6).find(s => s.name === decodedName) ?? CountingSystem.hiLo

  return (
    <div className="min-h-screen bg-green-900 p-6">
      <div className="max-w-lg mx-auto">
        <h1 className="text-2xl font-bold text-white mb-2">{system.name}</h1>
        <p className="text-white/60 mb-6">
          {system.isBalanced
            ? 'Balanced system'
            : `Unbalanced — IRC: ${system.initialRunningCount(6)} for 6 decks`}
        </p>
        <div className="grid grid-cols-4 gap-2">
          {Object.values(Rank).map(rank => {
            const tag = system.tags[rank] ?? 0
            return (
              <div key={rank} className="bg-white/10 rounded-lg p-3 text-center">
                <p className="text-white font-bold">{rank}</p>
                <p className={`text-lg font-bold ${tag > 0 ? 'text-green-400' : tag < 0 ? 'text-red-400' : 'text-gray-400'}`}>
                  {tag > 0 ? `+${tag}` : tag}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
