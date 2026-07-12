"use client"

import Image from "next/image"
import { useState } from "react"

const navLinks = [
    { href: "#features", label: "Features" },
    { href: "#solutions", label: "Solutions" },
    { href: "#intelligence", label: "AI Intelligence" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
]

const Header = () => {
    const [open, setOpen] = useState(false)

    return (
        <div className="absolute inset-x-0 top-4 z-20 mx-auto w-[calc(100%-1.5rem)] max-w-6xl sm:top-6 sm:w-[calc(100%-2rem)]">
            {/* Main bar */}
            <header className="flex items-center justify-between rounded-2xl bg-white/30 px-4 py-3 shadow-lg border border-white/40 sm:rounded-4xl sm:px-6 sm:py-2">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <Image src="/logo.svg" alt="Logo" width={40} height={40} className="sm:w-12 sm:h-12" />
                </div>

                {/* Desktop nav */}
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-sky-600">
                    {navLinks.map(({ href, label }) => (
                        <a key={href} href={href} className="hover:text-blue-700 transition-colors">{label}</a>
                    ))}
                </nav>

                {/* Desktop CTA buttons + mobile hamburger */}
                <div className="flex items-center gap-2 sm:gap-3">
                    <button className="hidden md:inline-flex cursor-pointer rounded-2xl border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:border-blue-400 hover:text-blue-600">
                        Log In
                    </button>
                    <button className="hidden md:inline-flex cursor-pointer rounded-2xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-700">
                        Get Started
                    </button>

                    {/* Hamburger — mobile only */}
                    <button
                        onClick={() => setOpen(!open)}
                        aria-label="Toggle navigation menu"
                        className="md:hidden cursor-pointer flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50"
                    >
                        <span className="sr-only">Menu</span>
                        {open ? (
                            /* X icon */
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        ) : (
                            /* Hamburger icon */
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <line x1="3" y1="12" x2="21" y2="12" />
                                <line x1="3" y1="18" x2="21" y2="18" />
                            </svg>
                        )}
                    </button>
                </div>
            </header>

            {/* Mobile dropdown drawer */}
            {open && (
                <div className="md:hidden mt-2 rounded-2xl border border-slate-200 bg-white/95 shadow-xl backdrop-blur-xl px-5 py-4 flex flex-col gap-3">
                    <nav className="flex flex-col gap-1">
                        {navLinks.map(({ href, label }) => (
                            <a
                                key={href}
                                href={href}
                                onClick={() => setOpen(false)}
                                className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                            >
                                {label}
                            </a>
                        ))}
                    </nav>
                    <div className="mt-1 border-t border-slate-100 pt-3 flex flex-col gap-2">
                        <button className="cursor-pointer w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-blue-400 hover:text-blue-600">
                            Log In
                        </button>
                        <button className="cursor-pointer w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:bg-blue-700">
                            Get Started
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Header