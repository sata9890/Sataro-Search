const apps = [
  {
    name: 'HabitBot',
    tag: 'AI Habit Coach',
    desc: 'Build lasting routines with an AI coach that adapts to your goals, nudges you at the right moments, and celebrates your streaks.',
    icon: '✓',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    name: 'Prompt Perfecter',
    tag: 'Prompt Engineering',
    desc: 'Refine and optimize your AI prompts. Get clearer instructions, better outputs, and a library of reusable templates.',
    icon: '✦',
    color: 'from-violet-500 to-fuchsia-500',
  },
  {
    name: 'Sataro Search',
    tag: 'Intelligent Search',
    desc: 'Semantic search across the Sataro ecosystem — find apps, docs, and answers in natural language.',
    icon: '⌕',
    color: 'from-sky-500 to-indigo-500',
  },
]

export default function Apps() {
  return (
    <section id="apps" className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-extrabold text-slate-900">Featured Apps</h2>
        <p className="mt-3 text-slate-600">Intelligent tools designed to make you more productive.</p>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {apps.map((app) => (
          <div key={app.name} className="group p-6 rounded-2xl bg-white border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className={`grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br ${app.color} text-white text-xl font-bold`}>
              {app.icon}
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-900">{app.name}</h3>
            <p className="text-xs font-semibold text-brand-600 uppercase tracking-wide">{app.tag}</p>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">{app.desc}</p>
            <a href="#" className="mt-5 inline-block text-sm font-semibold text-brand-600 group-hover:text-brand-700">
              Learn more →
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
