import React from 'react'

const HomeWhy = () => {
    return (
        <section className="bg-slate-50 py-16">
            <div className="mx-auto max-w-6xl px-6">
                <div className="text-center">
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Why RIO is different</p>
                    <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                        <span className="text-blue-600">Track Progress,</span> Not Just Checkboxes
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
                        RIO connects your habits, goals, and performance into one intelligent system, helping you measure real progress, identify what works, and build lasting consistency.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 xl:grid-cols-[1fr_1fr]">
                    <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
                        <p className="mb-8 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Other Apps</p>
                        <ul className="space-y-4 text-slate-700">
                            <li className="flex items-start gap-3">
                                <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-600 text-lg">✕</span>
                                Checkbox completion only
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-600 text-lg">✕</span>
                                No context behind your data
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-600 text-lg">✕</span>
                                Streaks without direction
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-600 text-lg">✕</span>
                                No AI analysis or guidance
                            </li>
                        </ul>
                    </div>

                    <div className="rounded-[32px] border border-blue-200 bg-white p-8 shadow-[0_24px_60px_rgba(37,99,235,0.12)]">
                        <p className="mb-8 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">RiO AI</p>
                        <ul className="space-y-4 text-slate-700">
                            <li className="flex items-start gap-3">
                                <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 text-lg">✓</span>
                                Outcome-focused tracking
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 text-lg">✓</span>
                                Structured AI insights
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 text-lg">✓</span>
                                Community-ready system
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 text-lg">✓</span>
                                Burnout-aware guidance
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HomeWhy