'use client'
import { motion } from 'framer-motion'
import { Card, Suit } from '@/lib/game/types'

const suitColor = (suit: Suit) =>
  suit === Suit.Diamonds || suit === Suit.Hearts ? 'text-red-600' : 'text-gray-900'

const suitSymbol: Record<Suit, string> = {
  [Suit.Clubs]: '♣',
  [Suit.Diamonds]: '♦',
  [Suit.Hearts]: '♥',
  [Suit.Spades]: '♠',
}

export function CardView({
  card,
  width = 80,
  height = 112,
  className = '',
}: {
  card: Card
  width?: number
  height?: number
  className?: string
}) {
  return (
    <motion.div
      layout
      initial={{ scale: 0, rotate: -10 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`relative rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.35)] flex-shrink-0 ${className}`}
      style={{ width, height }}
    >
      {card.isFaceDown ? (
        <div className="w-full h-full rounded-lg bg-[#1a3a6b] border border-white/20 overflow-hidden relative">
          <div
            className="absolute inset-[6px] rounded"
            style={{
              background:
                'repeating-linear-gradient(45deg, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.07) 2px, transparent 2px, transparent 8px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.07) 2px, transparent 2px, transparent 8px)',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white/60 text-lg">◆</span>
          </div>
        </div>
      ) : (
        <div className="w-full h-full rounded-lg bg-white border border-gray-200 relative overflow-hidden flex items-center justify-center">
          {/* Top-left corner */}
          <div className={`absolute top-1.5 left-1.5 flex flex-col items-center leading-none ${suitColor(card.suit)}`}>
            <span className="text-xs font-bold">{card.rank}</span>
            <span className="text-xs font-bold">{suitSymbol[card.suit]}</span>
          </div>

          {/* Center suit */}
          <span className={`text-3xl ${suitColor(card.suit)}`}>{suitSymbol[card.suit]}</span>

          {/* Bottom-right corner (rotated 180) */}
          <div className={`absolute bottom-1.5 right-1.5 flex flex-col items-center leading-none rotate-180 ${suitColor(card.suit)}`}>
            <span className="text-xs font-bold">{card.rank}</span>
            <span className="text-xs font-bold">{suitSymbol[card.suit]}</span>
          </div>
        </div>
      )}
    </motion.div>
  )
}
