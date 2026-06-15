'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function NavBar() {
  const path = usePathname()
  const links = [
    { href: '/play', label: 'Play' },
    { href: '/autoplay', label: 'AI Play' },
    { href: '/train', label: 'Train' },
    { href: '/systems', label: 'Systems' },
    { href: '/stats', label: 'Stats' },
  ]
  return (
    <nav className="bg-[#0a1f10]/95 backdrop-blur border-b border-white/5 px-6 py-3 flex items-center gap-8 sticky top-0 z-50">
      <Link href="/" className="text-white font-black text-lg tracking-tight mr-2">
        <span className="text-green-400">♠</span> BlackjackAI
      </Link>
      <div className="flex gap-6">
        {links.map(l => {
          const active = path === l.href || path.startsWith(l.href + '/')
          return (
            <Link key={l.href} href={l.href}
              className={`text-sm font-medium transition-colors relative pb-0.5 ${
                active
                  ? 'text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-green-400 after:rounded-full'
                  : 'text-white/50 hover:text-white/80'
              }`}>
              {l.label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
