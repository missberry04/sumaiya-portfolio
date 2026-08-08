const links = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="mono text-sm font-semibold text-white">
          sumaiya<span className="text-violet-400">.</span>dev
        </a>
        <ul className="mono hidden gap-8 text-sm text-neutral-400 sm:flex">
          {links.map((link, i) => (
            <li key={link.href}>
              <a href={link.href} className="transition hover:text-violet-400">
                <span className="text-violet-400">0{i + 1}.</span> {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
