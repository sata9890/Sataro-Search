export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-indigo-50" />
      <div className="relative max-w-6xl mx-auto px-6 py-24 sm:py-32 text-center">
        <span className="inline-block px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-semibold tracking-wide uppercase">
          AI Project Suite
        </span>
        <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900">
          The Sataro Ecosystem
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-600">
          A complete suite of intelligent apps — from habit tracking to prompt engineering —
          built with React, TypeScript, and Tailwind CSS.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <a href="#apps" className="px-6 py-3 rounded-xl bg-brand-600 text-white font-semibold shadow-lg shadow-brand-600/20 hover:bg-brand-700 transition-colors">
            Explore the Apps
          </a>
          <a href="#faq" className="px-6 py-3 rounded-xl bg-white text-slate-700 font-semibold border border-slate-200 hover:border-brand-300 transition-colors">
            Learn More
          </a>
        </div>
      </div>
    </section>
  )
}
