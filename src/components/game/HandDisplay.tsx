import { Hand, handTotal } from '@/lib/game/types'
import { CardView } from './CardView'

export function HandDisplay({ hand, label }: { hand: Hand; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-white font-bold">{label} — {handTotal(hand)}</p>
      <div className="flex gap-2">
        {hand.cards.map(card => <CardView key={card.id} card={card} />)}
      </div>
    </div>
  )
}
