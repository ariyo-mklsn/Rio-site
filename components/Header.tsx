import Image from "next/image"

const Header = () => {
    return (
        <header className="absolute inset-x-0 top-6 z-20 mx-auto flex w-[calc(100%-2rem)] max-w-6xl items-center justify-between rounded-4xl bg-transparent px-6 py-4 shadow-md border border-slate-300 backdrop-blur-xl">
            <div className="flex items-center gap-3">
                <Image src="/logo.svg" alt="Logo" width={48} height={48} />
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-sky-600">
                <a href="#features" className="hover:text-blue-700">Features</a>
                <a href="#solutions" className="hover:text-blue-700">Solutions</a>
                <a href="#intelligence" className="hover:text-blue-700">AI Intelligence</a>
                <a href="#about" className="hover:text-blue-700">About</a>
                <a href="#contact" className="hover:text-blue-700">Contact</a>
            </nav>
            <div className="flex items-center gap-3">
                <button className="rounded-2xl border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:border-blue-400 hover:text-blue-600">
                    Log In
                </button>
                <button className="rounded-2xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-700">
                    Get Started
                </button>
            </div>
        </header>
    )
}

export default Header