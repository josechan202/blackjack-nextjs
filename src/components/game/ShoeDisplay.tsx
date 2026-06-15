'use client'

export function ShoeDisplay({ decksRemaining, totalDecks }: { decksRemaining: number; totalDecks: number }) {
  const ratio = Math.max(0, Math.min(1, decksRemaining / totalDecks))
  const cardCount = Math.round(ratio * 8) // 0–8 visible "cards" in stack
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-10" style={{ height: `${8 * 4 + 12}px` }}>
        {[...Array(Math.max(1, cardCount))].map((_, i) => (
          <div key={i} className="absolute w-10 h-[52px] bg-[#1a3a6b] border border-white/20 rounded-sm shadow-sm"
            style={{ bottom: `${i * 3}px`, left: `${i * 0.5}px` }} />
        ))}
      </div>
      <span className="text-white/40 text-[10px] tabular-nums">{decksRemaining.toFixed(1)}d</span>
    </div>
  )
}
