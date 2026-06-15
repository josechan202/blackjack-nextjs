'use client'

export function ChipStack({ amount }: { amount: number }) {
  const chipColor =
    amount >= 100 ? 'bg-gray-800 ring-gray-500' :
    amount >= 50  ? 'bg-red-600 ring-red-400' :
    amount >= 25  ? 'bg-green-600 ring-green-400' :
                    'bg-blue-600 ring-blue-400'
  return (
    <div className="flex flex-col items-center gap-0.5">
      {[...Array(Math.min(3, Math.ceil(amount / 25)))].map((_, i) => (
        <div key={i} className={`w-10 h-3 rounded-full ring-2 ${chipColor} shadow`} />
      ))}
      <span className="text-white/80 text-xs font-bold mt-1">${amount}</span>
    </div>
  )
}
