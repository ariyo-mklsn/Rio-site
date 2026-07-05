import React from 'react'
import Image from 'next/image'

const HomeValues = () => {
    return (
        <section className="bg-cyan-50 py-20">
            <div className="mx-auto max-w-6xl px-6">
                <div className="text-center">
                    <h2 className="text-sm uppercase tracking-[0.3em] text-slate-400">RIO'S CORE VALUES</h2>
                    <p className="mt-6 text-5xl font-bold tracking-tight text-slate-950">Your Productivity <span className="text-blue-600">Intelligence Layer</span></p>
                </div>
                <div className="mt-16 grid gap-8 lg:grid-cols-3">
                    {/* Card 1 - Purple */}
                    <div className="rounded-lg border-l-8 border-purple-500 bg-white p-8 shadow-md">
                        <div className="mb-6 inline-flex rounded-xl bg-purple-100 p-4">
                            <Image src="/window.svg" alt="Insights" width={32} height={32} />
                        </div>
                        <h3 className="mb-4 text-xl font-semibold text-slate-900">AI-Powered Insights</h3>
                        <p className="leading-7 text-slate-600">
                            Receive one structured, data-backed insight daily. RIO analyzes your habits and performance patterns to suggest clear next steps no noise, no speculation.
                        </p>
                    </div>

                    {/* Card 2 - Orange */}
                    <div className="rounded-lg border-l-8 border-orange-500 bg-white p-8 shadow-md">
                        <div className="mb-6 inline-flex rounded-xl bg-orange-100 p-4">
                            <Image src="/file.svg" alt="Unified" width={32} height={32} />
                        </div>
                        <h3 className="mb-4 text-xl font-semibold text-slate-900">Unified Growth System</h3>
                        <p className="leading-7 text-slate-600">
                            Goals, habits, streaks, and commitment tracking connected in one system. Every action aligns with measurable progress.
                        </p>
                    </div>

                    {/* Card 3 - Yellow */}
                    <div className="rounded-lg border-l-8 border-yellow-500 bg-white p-8 shadow-md">
                        <div className="mb-6 inline-flex rounded-xl bg-yellow-100 p-4">
                            <Image src="/globe.svg" alt="Communities" width={32} height={32} />
                        </div>
                        <h3 className="mb-4 text-xl font-semibold text-slate-900">Built for Individuals & Communities</h3>
                        <p className="leading-7 text-slate-600">
                            Whether you are improving solo or inside a learning community, RIO scales accountability and visibility across members.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HomeValues