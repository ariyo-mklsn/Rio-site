import Image from "next/image"

const LandingHero = () => {
    return (
        <section className="relative flex min-h-[calc(100vh-120px)] items-center justify-between gap-12 bg-[url('/hero_back.svg')] bg-cover bg-center px-12 pt-28 pb-16">
            <div className="absolute inset-0 bg-cyan-50/90" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.18),_transparent_30%)]" />
            <div className="relative flex-1 max-w-2xl">
                <h1 className="text-5xl font-bold leading-tight tracking-tight text-slate-900 mb-6">
                    Turn Daily Effort Into <span className="text-blue-600">Visible Progress</span>
                </h1>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                    Build better habits, track your progress, and stay consistent with RIO AI, an
                    intelligent productivity system designed to help you achieve more without
                    burnout.
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                    <button className="rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-700">
                        Create Free Account
                    </button>
                    <button className="rounded-full border-2 border-blue-600 bg-white/90 px-8 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50">
                        Sign In
                    </button>
                </div>
                <p className="text-slate-600 text-sm">
                    No credit card required.<br />
                    Secure sign-up with email or Google.
                </p>
            </div>
            <div className="relative flex-1 flex justify-center">
                <div className="absolute -right-16 top-12 h-[520px] w-[420px] rounded-[3rem] bg-blue-600/90 blur-2xl" />
                <div className="relative z-10">
                    <Image
                        src="/hero_phone.png"
                        alt="phone mockup"
                        width={380}
                        height={760}
                        priority
                    />
                </div>
            </div>
        </section>
    )
}

export default LandingHero