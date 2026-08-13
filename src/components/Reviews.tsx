const reviews = [
  {
    name: 'Alex Rivera',
    role: 'Product Manager',
    text: 'HabitBot changed how I start my mornings. The AI nudges feel personal, not robotic. My streaks have never been longer.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'ML Engineer',
    text: 'Prompt Perfecter saved me hours. The template library alone is worth it — my outputs are sharper and more consistent.',
    rating: 5,
  },
  {
    name: 'Marcus Lee',
    role: 'Founder',
    text: 'The whole Sataro suite feels cohesive. One login, everything connected. Sataro Search finds what I need instantly.',
    rating: 4,
  },
]

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-1 text-amber-400">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i}>{i < n ? '★' : '☆'}</span>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className="bg-white border-y border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900">What People Say</h2>
          <p className="mt-3 text-slate-600">Loved by builders and doers alike.</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <Stars n={r.rating} />
              <blockquote className="mt-4 text-sm text-slate-700 leading-relaxed">"{r.text}"</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="grid place-items-center w-10 h-10 rounded-full bg-brand-100 text-brand-700 font-bold">
                  {r.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{r.name}</p>
                  <p className="text-xs text-slate-500">{r.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
