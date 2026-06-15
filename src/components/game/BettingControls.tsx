const chips = [
  { value: 10,  bg: 'bg-blue-600',  ring: 'ring-blue-400' },
  { value: 25,  bg: 'bg-green-600', ring: 'ring-green-400' },
  { value: 50,  bg: 'bg-red-600',   ring: 'ring-red-400' },
  { value: 100, bg: 'bg-gray-800',  ring: 'ring-gray-500' },
]

export function BettingControls({ onBet }: { onBet: (amount: number) => void }) {
  return (
    <div className="flex gap-4 items-center justify-center">
      {chips.map(chip => (
        <button
          key={chip.value}
          onClick={() => onBet(chip.value)}
          className={`w-14 h-14 rounded-full ${chip.bg} ring-2 ${chip.ring} text-white font-black text-sm shadow-lg hover:scale-110 active:scale-95 transition-transform flex items-center justify-center`}
        >
          ${chip.value}
        </button>
      ))}
    </div>
  )
}
