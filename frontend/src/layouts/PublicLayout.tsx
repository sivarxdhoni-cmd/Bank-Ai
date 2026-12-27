import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Logo } from '../components/Logo'

const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/#features' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'About', to: '/#about' },
]

export function PublicLayout() {
  const [open, setOpen] = useState(false)
  const { key } = useLocation()
  useEffect(() => setOpen(false), [key])

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="shell flex h-16 items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
            {NAV.map((n) => <Link key={n.label} to={n.to} className="font-medium text-muted hover:text-navy">{n.label}</Link>)}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Link to="/login" className="px-2 font-semibold text-navy">Login</Link>
            <Link to="/signup" className="btn btn-primary">Get Started</Link>
          </div>
          <button type="button" className="grid size-11 place-items-center text-navy lg:hidden" aria-expanded={open}
            aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav id="mobile-menu" className="shell flex flex-col gap-1 border-t border-line py-3 lg:hidden" aria-label="Mobile">
            {[...NAV, { label: 'Login', to: '/login' }].map((n) => <Link key={n.label} to={n.to} className="py-2.5 font-medium">{n.label}</Link>)}
            <Link to="/signup" className="btn btn-primary">Get Started</Link>
          </nav>
        )}
      </header>

      <main id="main" className="flex-1"><Outlet /></main>

      <footer className="bg-navy-deep text-white/75">
        <div className="shell grid gap-8 py-12 md:grid-cols-[2fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-3 text-white">Connecting People. Empowering Protection.</p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed">
              Prototype disclaimer: BANK AI is a competition prototype built for the SBI Life IdeationX 3.0 challenge.
              It is not an official SBI Life product, has no integration with SBI Life and is not approved by IRDAI.
              It does not sell insurance or give financial advice.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-2.5">
            {[...NAV, { label: 'Login', to: '/login' }, { label: 'Get Started', to: '/signup' }].map((n) => (
              <Link key={n.label} to={n.to} className="hover:text-white">{n.label}</Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  )
}
