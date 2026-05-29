'use client'

import { useState } from 'react'
import Link from 'next/link'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/get-involved', label: 'Get Involved' },
  { href: '/resources', label: 'Resources' },
  { href: '/shop', label: 'Shop' },
  { href: '/contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-brand-black text-white sticky top-0 z-50">
      <div className="max-w-[1180px] mx-auto px-6 h-[70px] flex items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src="/logo.png"
            alt="Hugs Are Free"
            className="w-[46px] h-[46px] rounded-full object-cover bg-brand-yellow border-2 border-white"
          />
        </Link>

        <ul className="hidden md:flex items-center gap-[26px] list-none">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-xs font-bold tracking-[0.08em] uppercase text-white hover:text-brand-yellow transition-colors pb-[3px]"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/get-involved"
          className="hidden md:inline-block bg-brand-pink text-white px-5 py-[11px] rounded-full text-[11px] font-extrabold tracking-[0.06em] uppercase hover:-translate-y-0.5 hover:brightness-110 transition-all whitespace-nowrap"
        >
          Join the Movement
        </Link>

        <button
          className="md:hidden flex flex-col gap-[5px]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-[26px] h-[3px] bg-white rounded transition-transform ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-[26px] h-[3px] bg-white rounded transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-[26px] h-[3px] bg-white rounded transition-transform ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-brand-black border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-xs font-bold tracking-[0.08em] uppercase text-white hover:text-brand-yellow"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/get-involved"
            className="bg-brand-pink text-white px-5 py-3 rounded-full text-[11px] font-extrabold tracking-[0.06em] uppercase text-center"
            onClick={() => setOpen(false)}
          >
            Join the Movement
          </Link>
        </div>
      )}
    </nav>
  )
}
