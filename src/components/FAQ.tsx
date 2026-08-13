import { useState } from 'react'

const faqs = [
  {
    q: 'What is the Sataro Ecosystem?',
    a: 'A suite of AI-powered apps — including HabitBot, Prompt Perfecter, and Sataro Search — built to work together under one account.',
  },
  {
    q: 'Is there a free tier?',
    a: 'Yes. Every app has a free plan with core features. Upgrade anytime for advanced AI capabilities and unlimited usage.',
  },
  {
    q: 'How does payment work?',
    a: 'Subscriptions are handled securely via Stripe. You can manage or cancel your plan at any time from your account dashboard.',
  },
  {
    q: 'Can I use the apps offline?',
    a: 'HabitBot works offline and syncs when you reconnect. Prompt Perfecter and Sataro Search require an internet connection.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="max-w-3xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
        <p className="mt-3 text-slate-600">Everything you need to know.</p>
      </div>
      <div className="space-y-3">
        {faqs.map((item, i) => {
          const isOpen = open === i
          return (
            <div key={i} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
              >
                {item.q}
                <span className={`text-brand-600 transition-transform ${isOpen ? 'rotate-45' : ''}`}>+</span>
              </button>
              {isOpen && (
                <p className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">{item.a}</p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
