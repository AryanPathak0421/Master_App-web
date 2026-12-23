import { useState } from 'react'
import { NavLink, Outlet, Link } from 'react-router-dom'
import { Menu, X, Search, Bell, ChevronDown, ArrowLeft, Shield } from 'lucide-react'
import { adminNav } from '../config/nav'
import { cn } from '../lib/cn'
import Avatar from '../components/ui/Avatar'
import BrandLogo from '../components/ui/BrandLogo'

function AdminNav({ onNavigate }) {
  return (
    <nav className="flex flex-col gap-5 p-3">
      {adminNav.map((group) => (
        <div key={group.section}>
          <p className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-soft/70">{group.section}</p>
          <div className="flex flex-col gap-0.5">
            {group.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-all duration-150',
                    isActive
                      ? 'bg-primary text-white shadow-sm shadow-primary/25'
                      : 'text-ink-soft hover:bg-primary/5 hover:text-ink',
                  )
                }
              >
                <item.icon className="h-[18px] w-[18px] shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      ))}
    </nav>
  )
}

export default function AdminLayout() {
  const [open, setOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-canvas lg:flex">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-line bg-surface lg:flex lg:flex-col">
        <div className="flex h-16 items-center border-b border-line px-5">
          <BrandLogo subtitle="Super Admin" />
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin"><AdminNav /></div>
        <Link to="/app" className="flex items-center gap-2 border-t border-line p-4 text-sm font-semibold text-ink-soft transition hover:bg-canvas hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Back to member site
        </Link>
      </aside>

      {/* Mobile sidebar */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-dark/45 backdrop-blur-sm animate-fade-in" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 flex w-72 flex-col overflow-y-auto bg-surface shadow-pop">
            <div className="flex h-16 items-center justify-between border-b border-line px-4">
              <BrandLogo size="sm" subtitle="Admin" />
              <button onClick={() => setOpen(false)} className="rounded-lg p-1.5 hover:bg-canvas"><X className="h-5 w-5 text-ink-soft" /></button>
            </div>
            <div className="flex-1 overflow-y-auto"><AdminNav onNavigate={() => setOpen(false)} /></div>
            <Link to="/app" onClick={() => setOpen(false)} className="flex items-center gap-2 border-t border-line p-4 text-sm font-semibold text-ink-soft hover:text-primary">
              <ArrowLeft className="h-4 w-4" /> Back to member site
            </Link>
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Admin topbar */}
        <header className="sticky top-0 z-30 w-full border-b border-line bg-surface/90 shadow-nav backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between gap-2.5 px-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink-soft hover:bg-canvas lg:hidden"
                onClick={() => setOpen(true)}
                aria-label="Open admin menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <Link to="/admin" className="lg:hidden">
                <BrandLogo size="sm" subtitle="Admin" />
              </Link>
            </div>

            <div className="relative hidden w-full max-w-md sm:block">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
              <input placeholder="Search members, listings, transactions…" className="input h-10 bg-canvas/70 pl-10 focus:bg-surface" />
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileSearchOpen((s) => !s)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-canvas/70 text-ink-soft sm:hidden"
                aria-label="Toggle search"
              >
                {mobileSearchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
              </button>
              <span className="hidden items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary sm:inline-flex">
                <Shield className="h-3.5 w-3.5" /> Super Admin
              </span>
              <button className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink-soft transition hover:bg-canvas" aria-label="Notifications">
                <Bell className="h-[18px] w-[18px]" />
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-danger ring-2 ring-surface" />
              </button>
              <div className="flex h-9 items-center gap-1.5 rounded-xl border border-transparent px-1 hover:border-line hover:bg-canvas sm:pr-2">
                <Avatar name="Admin User" size="sm" className="h-8 w-8" />
                <ChevronDown className="hidden h-3.5 w-3.5 text-ink-soft sm:block" />
              </div>
            </div>
          </div>

          {mobileSearchOpen && (
            <div className="border-t border-line bg-surface px-3 py-2.5 sm:hidden animate-fade-in">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
                <input autoFocus placeholder="Search members, listings, transactions…" className="input h-10 bg-canvas/70 pl-10 focus:bg-surface" />
              </div>
            </div>
          )}
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <div className="mx-auto min-w-0 max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
