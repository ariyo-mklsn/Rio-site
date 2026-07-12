import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Top nav row */}
        <div className="flex flex-col items-center gap-6 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <a href="/" className="text-2xl font-bold">
            <Image src="/logo.svg" alt="RIO" width={120} height={40} className="sm:w-[150px]" />
          </a>
          <nav className="flex flex-wrap justify-center gap-4 text-sm sm:gap-8">
            <a href="#about" className="hover:text-blue-200 transition-colors">
              About Rio
            </a>
            <a href="#contact" className="hover:text-blue-200 transition-colors">
              Contact
            </a>
            <a href="#terms" className="hover:text-blue-200 transition-colors">
              Terms of Service
            </a>
            <a href="#privacy" className="hover:text-blue-200 transition-colors">
              Privacy Policy
            </a>
          </nav>
        </div>

        {/* Separator line */}
        <hr className="border-blue-700 mb-6" />

        {/* Copyright */}
        <div className="text-center text-white text-sm">
          © 2026 RIO AI. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer