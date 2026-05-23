export default function Home() {
  const faqs = [
    {
      q: "Is my identity really anonymous?",
      a: "Yes. You get a randomly generated alias. No real names, emails, or identifying info is ever shared with your accountability group."
    },
    {
      q: "How does peer matching work?",
      a: "Our algorithm matches you with 3–5 developers based on your self-reported productivity struggles, timezone, and work style — not your employer or identity."
    },
    {
      q: "Can I cancel anytime?",
      a: "Absolutely. Cancel from your dashboard with one click. No questions, no retention emails, no hassle."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          For Remote Developers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Anonymous accountability<br />for developers who slack off
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Join a private peer group, track your daily output, and stay honest — without anyone knowing who you are. No judgment, just results.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-3 rounded-lg transition-colors duration-150"
        >
          Start for $19/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No credit card games.</p>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 max-w-md mx-auto text-center">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="flex items-end justify-center gap-1 mb-4">
            <span className="text-5xl font-bold text-white">$19</span>
            <span className="text-[#8b949e] mb-2">/month</span>
          </div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Anonymous peer group (3–5 devs)",
              "Daily productivity check-ins",
              "Weekly group accountability reports",
              "Real-time group chat (no names)",
              "Streak tracking & nudges",
              "Cancel anytime"
            ].map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5 font-bold">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base py-3 rounded-lg transition-colors duration-150"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
