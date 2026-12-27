import { Home, LogOut, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ApiStatus } from '../components/ApiStatus'
import { Logo } from '../components/Logo'
import { useAuth } from '../context/authContext'
import { MODULES, modulePath } from '../utils/modules'

export function DashboardLayout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { user, signOut } = useAuth()
  useEffect(() => setOpen(false), [pathname])

  const link = ({ isActive }: { isActive: boolean }) =>
    `flex min-h-11 items-center gap-3 rounded-lg px-3 font-medium ${isActive ? 'bg-white text-navy' : 'text-white/80 hover:bg-white/10'}`
  const ordered = [...MODULES].sort((a, b) => Number(b.slug === 'dashboard') - Number(a.slug === 'dashboard'))

  return (
    <div className="min-h-screen bg-mist lg:grid lg:grid-cols-[17rem_1fr]">
      <aside className="bg-navy-deep text-white lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
        <div className="flex h-16 items-center justify-between px-5">
          <Logo light />
          <button type="button" className="grid size-11 place-items-center lg:hidden" aria-expanded={open}
            aria-controls="sidebar" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="sidebar" aria-label="Dashboard" className={`${open ? 'block' : 'hidden'} space-y-1 px-3 pb-5 lg:block`}>
          {ordered.map((m) => (
            <NavLink key={m.slug} to={modulePath(m)} end className={link}>
              <m.icon className="size-5 shrink-0" aria-hidden="true" />{m.shortName}
            </NavLink>
          ))}
          <div className="!mt-4 border-t border-white/20 pt-3">
            <Link to="/" className={link({ isActive: false })}><Home className="size-5" aria-hidden="true" />Back to home</Link>
            {user && (
              <button type="button" onClick={() => void signOut()} className={`${link({ isActive: false })} w-full`}>
                <LogOut className="size-5" aria-hidden="true" />Log out
              </button>
            )}
          </div>
        </nav>
      </aside>
      <div className="min-w-0">
        <header className="flex min-h-16 flex-wrap items-center justify-between gap-2 border-b border-line bg-white px-5 py-3 sm:px-8">
          <p className="text-base text-muted">{user ? user.email : 'Local demo mode: no account, nothing is saved'}</p>
          <ApiStatus />
        </header>
        <main className="mx-auto max-w-5xl p-5 sm:p-8"><Outlet /></main>
      </div>
    </div>
  )
}
