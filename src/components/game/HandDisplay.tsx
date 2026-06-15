import { Hand, handTotal } from '@/lib/game/types'
import { CardView } from './CardView'

export function HandDisplay({ hand, label, hideLabel }: { hand: Hand; label?: string; hideLabel?: boolean }) {
  const total = handTotal(hand)
  return (
    <div className="flex flex-col items-center gap-2">
      {!hideLabel && label && (
        <div className="flex items-center gap-2">
          <p className="text-white/70 text-sm font-medium">{label}</p>
          {total > 0 && <span className="bg-black/40 text-white text-xs px-2 py-0.5 rounded-full">{total}</span>}
        </div>
      )}
      {total > 0 && hideLabel && (
        <span className="bg-black/40 text-white text-xs px-2 py-0.5 rounded-full mb-1">{total}</span>
      )}
      <div className="flex gap-2 flex-wrap justify-center">
        {hand.cards.map(card => <CardView key={card.id} card={card} />)}
      </div>
    </div>
  )
}
