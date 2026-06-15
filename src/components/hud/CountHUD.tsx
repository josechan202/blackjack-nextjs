'use client'
import { useCountingStore } from '@/store/countingStore'
import { useHeatStore } from '@/store/heatStore'
import { Rank } from '@/lib/game/types'
import { CountingEngine } from '@/lib/game/counting'
import { HeatState } from '@/lib/game/heat'

export function CountHUD() {
  const { engine, overlayMode } = useCountingStore()
  const { state: heat } = useHeatStore()

  return (
    <div className="bg-black/80 rounded-xl p-3 text-xs w-48">
      <p className="text-gray-400 text-[10px] mb-1">{engine.system.name}</p>
      <div className="flex gap-3 mb-2">
        <div className="text-center">
          <p className="text-gray-500 text-[9px]">RC</p>
          <p className="text-cyan-400 text-lg font-bold">
            {engine.runningCount >= 0 ? '+' : ''}{engine.runningCount}
          </p>
        </div>
        {overlayMode === 'beginner' && (
          <>
            <div className="text-center">
              <p className="text-gray-500 text-[9px]">TC</p>
              <p className="text-green-400 text-lg font-bold">{engine.trueCount.toFixed(1)}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-500 text-[9px]">Decks</p>
              <p className="text-orange-400 text-lg font-bold">{engine.decksRemaining.toFixed(1)}</p>
            </div>
          </>
        )}
      </div>
      {overlayMode === 'beginner' && (
        <>
          <p className={`text-[10px] mb-1 ${engine.estimatedEV >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            EV: {(engine.estimatedEV * 100).toFixed(2)}%
          </p>
          <RankDistribution engine={engine} />
          <HeatBar heat={heat} />
        </>
      )}
    </div>
  )
}

function RankDistribution({ engine }: { engine: CountingEngine }) {
  const ranks = [
    Rank.Ace, Rank.Ten, Rank.Nine, Rank.Eight, Rank.Seven,
    Rank.Six, Rank.Five, Rank.Four, Rank.Three, Rank.Two,
  ]
  const max = engine.deckCount * 4
  return (
    <div className="flex gap-0.5 mb-1">
      {ranks.map(r => {
        const count = engine.rankCounts[r] ?? max
        const ratio = count / max
        return (
          <div key={r} className="flex flex-col items-center">
            <span className="text-[7px] text-white">{count}</span>
            <div
              className="w-3.5 h-5 rounded-sm"
              style={{ background: `hsl(${ratio * 120}, 70%, 50%)` }}
            />
            <span className="text-[7px] text-gray-500">{r}</span>
          </div>
        )
      })}
    </div>
  )
}

function HeatBar({ heat }: { heat: HeatState }) {
  const color =
    heat.level < 50 ? 'bg-green-500' : heat.level < 80 ? 'bg-orange-500' : 'bg-red-500'
  return (
    <div>
      <div className="flex items-center gap-1 mb-0.5">
        <span className="text-[9px] text-gray-400">Heat: {heat.level}</span>
      </div>
      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all`}
          style={{ width: `${heat.level}%` }}
        />
      </div>
      {heat.pitBossWatching && (
        <p className="text-orange-400 text-[8px] mt-0.5">Pit boss watching</p>
      )}
    </div>
  )
}
