'use client'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="py-20">
      <section className="text-center space-y-6">
        <h1 className="text-5xl md:text-6xl font-[600] font-[var(--font-poppins)]">
          Master Real Conversations.{` `}
          <span className="gradient-text">Learn Faster. Speak Smarter.</span>
        </h1>
        <p className="text-white/80 max-w-2xl mx-auto">
          A gamified language platform with AI coaching, community practice, and fluency analytics.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link href="#" className="btn-gold">Start Free</Link>
          <a href="#how" className="btn-ghost">How it Works</a>
        </div>
      </section>

      <section id="how" className="grid md:grid-cols-3 gap-6 mt-16">
        {[
          { t: 'Layered Method', d: 'Word → Phrase → Dialogue. Retain faster with adaptive review.' },
          { t: 'AI Coach', d: 'Real-time speech feedback on pronunciation and confidence.' },
          { t: 'Circles', d: 'Practice with people, leaderboards, and events.' },
        ].map((c, i) => (
          <div key={i} className="holo-card">
            <h3 className="text-xl font-semibold mb-2">{c.t}</h3>
            <p className="text-white/80">{c.d}</p>
          </div>
        ))}
      </section>
    </main>
  )
}
