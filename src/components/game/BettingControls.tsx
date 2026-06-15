export function BettingControls({ onBet }: { onBet: (amount: number) => void }) {
  return (
    <div className="flex gap-3">
      {[10, 25, 50, 100].map(v => (
        <button
          key={v}
          onClick={() => onBet(v)}
          className="px-4 py-2 bg-amber-500 text-white rounded-lg font-bold hover:bg-amber-600"
        >
          ${v}
        </button>
      ))}
    </div>
  )
}
