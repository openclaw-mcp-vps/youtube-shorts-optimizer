export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] text-[#58a6ff] text-xs font-semibold tracking-widest uppercase">
          YouTube Shorts Optimizer
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Optimize YouTube Shorts for{' '}
          <span className="text-[#58a6ff]">Maximum Reach</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Analyze performance metrics, predict the best posting times, track trending audio and hashtags, and A/B test thumbnails — all in one dashboard.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $12 / mo
        </a>
        <p className="mt-4 text-xs text-[#6e7681]">No contracts. Cancel anytime.</p>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            ['Performance Analytics', 'Deep-dive metrics for every Short'],
            ['Optimal Post Times', 'ML-predicted windows for your audience'],
            ['Trending Audio & Tags', 'Ride waves before they peak'],
            ['Thumbnail A/B Tests', 'Data-driven click-through wins'],
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] rounded-xl p-4 border border-[#30363d]">
              <p className="text-[#58a6ff] font-semibold text-sm mb-1">{title}</p>
              <p className="text-[#8b949e] text-xs">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center shadow-xl">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$12</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            {[
              'Unlimited Shorts analysis',
              'ML posting-time predictions',
              'Trending audio & hashtag tracker',
              'Thumbnail A/B testing suite',
              'Automated algorithm recommendations',
              'Priority email support',
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            [
              'How does the posting-time prediction work?',
              'We analyze your historical Shorts data alongside audience activity patterns using a machine-learning model, then surface the windows where your viewers are most active and the algorithm is most receptive.',
            ],
            [
              'Do I need to share my YouTube credentials?',
              'No passwords needed. We use the official YouTube Data API with OAuth 2.0, so you grant read-only access securely and can revoke it at any time from your Google account.',
            ],
            [
              'Can I cancel my subscription anytime?',
              'Yes. There are no long-term contracts. Cancel from your billing portal with one click and you will not be charged again.',
            ],
          ].map(([q, a]) => (
            <details key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 group">
              <summary className="cursor-pointer font-semibold text-[#c9d1d9] list-none flex justify-between items-center">
                {q}
                <span className="text-[#58a6ff] text-lg">+</span>
              </summary>
              <p className="mt-3 text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#6e7681]">
        &copy; {new Date().getFullYear()} YouTube Shorts Optimizer. All rights reserved.
      </footer>
    </main>
  )
}
