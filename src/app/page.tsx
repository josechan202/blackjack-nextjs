import Link from 'next/link'

const cards = [
  { href: '/play', icon: '🃏', title: 'Play', desc: 'Full blackjack with live card counting HUD' },
  { href: '/autoplay', icon: '🤖', title: 'AI Play', desc: 'Watch perfect basic strategy in action' },
  { href: '/train', icon: '🎯', title: 'Train', desc: 'Flash drills, RC sprint, TC conversion, exam' },
  { href: '/systems', icon: '📊', title: 'Systems', desc: 'Explore all 11 counting systems' },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0d3320] flex flex-col items-center justify-center px-6 py-16">
      <div className="text-center mb-12">
        <div className="text-6xl mb-4">♠ ♥ ♦ ♣</div>
        <h1 className="text-5xl font-black text-white tracking-tight mb-3">BlackjackAI</h1>
        <p className="text-white/50 text-lg max-w-md mx-auto">
          Master card counting with all 11 systems. Play, train, and watch the AI demonstrate perfect strategy.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 max-w-xl w-full">
        {cards.map(c => (
          <Link key={c.href} href={c.href}
            className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-6 transition-all group">
            <div className="text-3xl mb-3">{c.icon}</div>
            <h2 className="text-white font-bold text-lg mb-1 group-hover:text-green-400 transition-colors">{c.title}</h2>
            <p className="text-white/40 text-sm leading-relaxed">{c.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
