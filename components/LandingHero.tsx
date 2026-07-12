import Image from "next/image"

const LandingHero = () => {
    return (
        <section className="relative flex min-h-[calc(100vh-80px)] flex-col items-center justify-center gap-10 bg-[url('/hero_back.svg')] bg-cover bg-center px-6 pt-28 pb-16 sm:flex-row sm:items-center sm:justify-between sm:px-12 sm:pt-28 sm:pb-16">
            <div className="absolute inset-0 bg-cyan-50/50" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.22),_transparent_40%)]" />
            <div className="relative z-10 w-full max-w-xl text-center sm:flex-1 sm:text-left">
                <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 mb-5 sm:text-5xl">
                    Turn Daily Effort Into <span className="text-blue-600">Visible Progress</span>
                </h1>
                <p className="text-slate-600 text-base leading-relaxed mb-8 sm:text-lg">
                    Build better habits, track your progress, and stay consistent with RIO AI, an
                    intelligent productivity system designed to help you achieve more without
                    burnout.
                </p>
                <div className="flex flex-wrap justify-center gap-4 mb-6 sm:justify-start">
                    <button className="cursor-pointer rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-700 active:scale-95">
                        Create Free Account
                    </button>
                    <button className="cursor-pointer rounded-full border-2 border-blue-600 bg-white/90 px-8 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50 active:scale-95">
                        Sign In
                    </button>
                </div>
                <p className="text-slate-600 text-sm text-center sm:text-left">
                    No credit card required.<br />
                    Secure sign-up with email or Google.
                </p>
            </div>
            <div className="relative z-10 hidden sm:flex flex-1 justify-center">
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