import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Top nav row */}
        <div className="flex items-center justify-between pb-6">
          <a href="/" className="text-2xl font-bold">
            <Image src="/logo.svg" alt="RIO" width={150} height={50} />
          </a>
          <nav className="flex gap-8">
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
        <div className="text-center text-white">
          © 2026 RIO AI. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer