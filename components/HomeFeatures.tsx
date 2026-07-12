import React from 'react'
import Image from 'next/image'

const HomeFeatures = () => {
  return (
    <section className="bg-[#E6F6F7] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">RIO'S FEATURES</p>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Built for <span className="text-blue-600">Consistency.</span> Designed for <span className="text-blue-600">Clarity.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600">
            See completion percentages, streak details, and active streaks in a clean, scannable interface built to keep you on track.
          </p>
        </div>

        <div className="mt-16 grid gap-14">
          {/* Row 1: text left, image right */}
          <div className="flex flex-col gap-10 lg:grid lg:items-center lg:grid-cols-[1.2fr_1fr]">
            <div className="max-w-xl">
              <h3 className="text-xl font-semibold text-slate-950">Real-Time Dashboard</h3>
              <p className="mt-3 text-slate-600 leading-7">
                See completion percentages, weekly commitment, and active streaks in a clean, scannable interface.
              </p>
            </div>
            <div className="mx-auto w-full max-w-[280px] overflow-hidden rounded-[32px] border border-slate-200 shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
              <Image src="/phone_dashboard.png" alt="Real-Time Dashboard" width={320} height={720} />
            </div>
          </div>

          {/* Row 2: image left, text right — reversed on mobile */}
          <div className="flex flex-col gap-10 lg:grid lg:items-center lg:grid-cols-[1fr_1.2fr]">
            <div className="order-2 lg:order-1 mx-auto w-full max-w-[280px] overflow-hidden rounded-[32px] border border-slate-200 shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
              <Image src="/phone_trackin.png" alt="Smart Streak Tracking" width={320} height={720} />
            </div>
            <div className="order-1 lg:order-2 max-w-xl">
              <h3 className="text-xl font-semibold text-slate-950">Smart Streak Tracking</h3>
              <p className="mt-3 text-slate-600 leading-7">
                Enjoy automatic streak tracking, clear reset guidelines, and milestone recognition designed to help you build habits that last.
              </p>
            </div>
          </div>

          {/* Row 3: text left, image right */}
          <div className="flex flex-col gap-10 lg:grid lg:items-center lg:grid-cols-[1.2fr_1fr]">
            <div className="max-w-xl">
              <h3 className="text-xl font-semibold text-slate-950">Commitment Monitoring</h3>
              <p className="mt-3 text-slate-600 leading-7">
                Get a clear picture of your daily and weekly progress with automatic habit tracking that records both completed and missed activities.
              </p>
            </div>
            <div className="mx-auto w-full max-w-[280px] overflow-hidden rounded-[32px] border border-slate-200 shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
              <Image src="/phone_monitoring.png" alt="Commitment Monitoring" width={320} height={720} />
            </div>
          </div>

          {/* Row 4: image left, text right — reversed on mobile */}
          <div className="flex flex-col gap-10 lg:grid lg:items-center lg:grid-cols-[1fr_1.2fr]">
            <div className="order-2 lg:order-1 mx-auto w-full max-w-[280px] overflow-hidden rounded-[32px] border border-slate-200 shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
              <Image src="/phone_engine.png" alt="Structured AI Engine" width={320} height={720} />
            </div>
            <div className="order-1 lg:order-2 max-w-xl">
              <h3 className="text-xl font-semibold text-slate-950">Structured AI Engine</h3>
              <p className="mt-3 text-slate-600 leading-7">
                Receive intelligent, data driven insights based on your habits, performance, and behavior. Every recommendation is backed by real patterns, not guesswork.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeFeatures