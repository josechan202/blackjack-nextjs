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

export function CardView({ card, width = 70, height = 100 }: { card: Card; width?: number; height?: number }) {
  return (
    <motion.div
      layout
      initial={{ scale: 0, rotate: -10 }}
      animate={{ scale: 1, rotate: 0 }}
      className="rounded-lg shadow-lg flex items-center justify-center"
      style={{ width, height, background: card.isFaceDown ? '#1e40af' : '#fff', border: '1px solid #ddd' }}
    >
      {card.isFaceDown ? (
        <span className="text-white text-2xl">&#9824;</span>
      ) : (
        <div className={`text-center font-bold ${suitColor(card.suit)}`}>
          <div className="text-2xl">{card.rank}</div>
          <div className="text-xl">{suitSymbol[card.suit]}</div>
        </div>
      )}
    </motion.div>
  )
}
