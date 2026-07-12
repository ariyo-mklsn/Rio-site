import React from 'react'

const HomeHow = () => {
  return (
    <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">HOW RIO WORKS</p>
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              From <span className="text-blue-600">Sign-Up</span> to <span className="text-blue-600">Progress</span> in Minutes
            </h2>
          </div>

          <div className="mt-16">
            {/* Mobile: simple numbered cards */}
            <div className="flex flex-col gap-6 md:hidden">
              {[
                { n: 1, title: "Create Your Account", body: "Sign up with email or Google. Verify your account securely and access your personalized dashboard instantly." },
                { n: 2, title: "Set Your First Goal", body: "Define your goal, choose a habit, set frequency, and confirm. Structured onboarding gets you started quickly." },
                { n: 3, title: "Track Daily Commitment", body: "Check in once per habit per day. Monitor weekly consistency and watch your streaks build automatically." },
                { n: 4, title: "Improve With AI Guidance", body: "Get one personalized insight each morning based on real data. Clear, actionable, and built to strengthen consistency." },
              ].map(({ n, title, body }) => (
                <div key={n} className="flex items-start gap-4 rounded-lg bg-cyan-100 p-5">
                  <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-lg">{n}</div>
                  <div>
                    <h4 className="mb-1 text-base font-semibold text-slate-900">{title}</h4>
                    <p className="text-sm text-slate-600">{body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop: timeline layout */}
            <div className="hidden md:grid grid-cols-[120px_1fr] gap-8">
              {/* Timeline column */}
              <div className="relative flex flex-col items-center">
                {/* Vertical line */}
                <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-blue-600 transform -translate-x-1/2" />
                
                {/* Circles */}
                <div className="relative z-10 space-y-32">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-xl">1</div>
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-xl">2</div>
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-xl">3</div>
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-xl">4</div>
                </div>
              </div>

              {/* Content column */}
              <div className="space-y-8 pt-1">
                <div className="rounded-lg bg-cyan-100 p-6">
                  <h4 className="mb-2 text-lg font-semibold text-slate-900">Create Your Account</h4>
                  <p className="text-slate-600">
                    Sign up with email or Google. Verify your account securely and access your personalized dashboard instantly.
                  </p>
                </div>

                <div className="rounded-lg bg-cyan-100 p-6">
                  <h4 className="mb-2 text-lg font-semibold text-slate-900">Set Your First Goal</h4>
                  <p className="text-slate-600">
                    Define your goal, choose a habit, set frequency, and confirm. Structured onboarding gets you started quickly.
                  </p>
                </div>

                <div className="rounded-lg bg-cyan-100 p-6">
                  <h4 className="mb-2 text-lg font-semibold text-slate-900">Track Daily Commitment</h4>
                  <p className="text-slate-600">
                    Check in once per habit per day. Monitor weekly consistency and watch your streaks build automatically.
                  </p>
                </div>

                <div className="rounded-lg bg-cyan-100 p-6">
                  <h4 className="mb-2 text-lg font-semibold text-slate-900">Improve With AI Guidance</h4>
                  <p className="text-slate-600">
                    Get one personalized insight each morning based on real data. Clear, actionable, and built to strengthen consistency.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex justify-center">
            <button className="cursor-pointer rounded-full bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700 active:scale-95 transition">
              Get Started For Free
            </button>
          </div>
        </div>
    </section>
  )
}

export default HomeHow