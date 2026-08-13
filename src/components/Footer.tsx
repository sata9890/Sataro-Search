export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-8 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-extrabold text-lg text-white">
            <span className="grid place-items-center w-8 h-8 rounded-lg bg-brand-600 text-white text-sm">S</span>
            Sataro
          </div>
          <p className="mt-4 text-sm text-slate-400 max-w-xs">
            An AI project suite built with React, TypeScript, and Tailwind CSS.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wide">Apps</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#apps" className="hover:text-white transition-colors">HabitBot</a></li>
            <li><a href="#apps" className="hover:text-white transition-colors">Prompt Perfecter</a></li>
            <li><a href="#apps" className="hover:text-white transition-colors">Sataro Search</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wide">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
            <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Sataro Ecosystem. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
