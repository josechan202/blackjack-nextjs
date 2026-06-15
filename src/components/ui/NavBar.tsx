import Link from 'next/link'

export function NavBar() {
  const links = [
    { href: '/play', label: 'Play' },
    { href: '/autoplay', label: 'AI Play' },
    { href: '/train', label: 'Train' },
    { href: '/systems', label: 'Systems' },
    { href: '/stats', label: 'Stats' },
  ]
  return (
    <nav className="bg-black/80 px-6 py-3 flex gap-6">
      {links.map(l => (
        <Link key={l.href} href={l.href} className="text-white/70 hover:text-white font-medium transition-colors">
          {l.label}
        </Link>
      ))}
    </nav>
  )
}
