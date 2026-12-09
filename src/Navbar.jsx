import { useState } from 'react'
import ruasLogo from './assets/ruas.png'
import vectorupdatedlogo from './assets/vector-updated.jpeg'

const links = [
  { label: 'What we Offer', href: '/#offer' },
   { label: 'Core Team', href: '/#team' },
  { label: 'Faculty Members', href: '/#faculty' },
  { label: 'Events', href: '/#events' },
  { label: 'Articles', href: '/#articles' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-stone-900/95 backdrop-blur-sm border-b border-gray-700">
      <div className="flex items-center px-6 py-4">
        {/* Left: RUAS Logo */}
        <div className="flex-1 flex justify-start">
          <img src={ruasLogo} alt="RUAS Logo" className="w-32 h-32 rounded-lg object-contain" />
        </div>

        {/* Center: Vector Logo */}
        <img src={vectorupdatedlogo} alt="Vector Club Logo" className="w-24 h-24 rounded-full" />

        {/* Right: Hamburger */}
        <div className="flex-1 flex justify-end">
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="text-white hover:text-purple-400 transition-colors"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Dropdown menu */}
      {open && (
        <nav className="absolute right-6 top-full mt-2 w-48 flex flex-col gap-1 rounded-xl border border-gray-600 bg-stone-800 p-3 shadow-lg">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-gray-300 hover:bg-stone-700 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}