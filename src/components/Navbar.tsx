const links = [
  { label: 'Apps', href: '#apps' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-extrabold text-lg text-brand-700">
          <span className="grid place-items-center w-8 h-8 rounded-lg bg-brand-600 text-white text-sm">S</span>
          Sataro
        </a>
        <ul className="hidden sm:flex items-center gap-8 text-sm font-medium text-slate-600">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-brand-600 transition-colors">{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#apps" className="px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700 transition-colors">
          Get Started
        </a>
      </nav>
    </header>
  )
}
