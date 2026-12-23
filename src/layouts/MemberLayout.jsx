import { useEffect, useState } from 'react'
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import {
  Search, Bell, MessageCircle, Plus, Menu, X, ChevronDown, LogOut, Settings, Store, ShieldCheck,
  ShoppingBag, ChevronRight,
} from 'lucide-react'
import { memberNav, mobileNav } from '../config/nav'
import { cn, inr } from '../lib/cn'
import Avatar from '../components/ui/Avatar'
import { VerifiedBadge } from '../components/ui/Badge'
import LocationSelector from '../components/navigation/LocationSelector'
import NotificationPanel from '../components/navigation/NotificationPanel'
import RightRail from '../components/navigation/RightRail'
import BrandLogo from '../components/ui/BrandLogo'
import { useApp } from '../context/AppContext'

const Logo = ({ compact, textClass = '' }) => (
  <Link to="/app" className="group flex shrink-0 items-center">
    <BrandLogo showText={!compact} textClass={textClass} className="transition group-hover:scale-[1.02]" />
  </Link>
)

function SidebarLink({ item, onClick }) {
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-150',
          isActive
            ? 'bg-primary text-white shadow-sm shadow-primary/25'
            : 'text-ink-soft hover:bg-primary/5 hover:text-ink',
          item.accent === 'danger' && !isActive && 'text-danger hover:bg-danger/5 hover:text-danger',
        )
      }
    >
      {({ isActive }) => (
        <>
          <item.icon className={cn('h-[18px] w-[18px] shrink-0 transition-transform group-hover:scale-105', isActive && 'text-white')} />
          <span className="truncate">{item.label}</span>
        </>
      )}
    </NavLink>
  )
}

export function ProfileMenu({ hero = false }) {
  const { user, businessMode, setBusinessMode } = useApp()
  const [open, setOpen] = useState(false)
  return (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'flex h-9 items-center gap-1.5 rounded-xl border border-transparent px-1 transition sm:pr-2',
          hero
            ? 'rounded-full bg-white/15 p-0.5 backdrop-blur-md hover:bg-white/25 sm:pr-0.5'
            : 'hover:border-line hover:bg-canvas',
        )}
        aria-label="Account menu"
      >
        <Avatar name={user.name} size="sm" className={cn('h-8 w-8', hero && 'ring-2 ring-white/50')} />
        {!hero && (
          <>
            <span className="hidden max-w-[90px] truncate text-xs font-bold text-ink xl:block">
              {user.name.split(' ')[0]}
            </span>
            <ChevronDown className="hidden h-3.5 w-3.5 text-ink-soft sm:block" />
          </>
        )}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full z-40 mt-2 w-64 rounded-2xl border border-line bg-surface p-2 text-ink shadow-pop animate-scale-in">
            <div className="flex items-center gap-3 rounded-xl bg-canvas/70 p-2.5">
              <Avatar name={user.name} size="md" />
              <div className="min-w-0">
                <p className="flex items-center gap-1 truncate text-sm font-bold text-ink">
                  {user.name} <VerifiedBadge />
                </p>
                <p className="text-xs font-medium text-ink-soft">Trust score {user.trustScore}</p>
              </div>
            </div>
            <div className="my-1.5 h-px bg-line" />
            <Link to="/app/profile" onClick={() => setOpen(false)} className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-medium text-ink transition hover:bg-canvas">
              <Settings className="h-4 w-4 text-ink-soft" /> Profile &amp; settings
            </Link>
            <button onClick={() => { setBusinessMode(!businessMode); setOpen(false) }} className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-medium text-ink transition hover:bg-canvas">
              <Store className="h-4 w-4 text-ink-soft" /> {businessMode ? 'Exit Business Mode' : 'Switch to Business Mode'}
            </button>
            <Link to="/admin" onClick={() => setOpen(false)} className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-medium text-ink transition hover:bg-canvas">
              <ShieldCheck className="h-4 w-4 text-ink-soft" /> Super Admin Panel
            </Link>
            <div className="my-1.5 h-px bg-line" />
            <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-semibold text-danger transition hover:bg-danger/5">
              <LogOut className="h-4 w-4" /> Log out
            </Link>
          </div>
        </>
      )}
    </div>
  )
}

export default function MemberLayout() {
  const { neighbourhood, cartCount, cartSubtotal } = useApp()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/app' || location.pathname === '/app/'
  const isCart = location.pathname.startsWith('/app/cart')
  const fullBleed = location.pathname.startsWith('/app/map') || location.pathname.startsWith('/app/chat')

  useEffect(() => {
    if (!mobileNavOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [mobileNavOpen])

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-canvas">
      {/* Top navigation (hidden on <lg when on Home because Home merges it into the tall hero banner) */}
      <header
        className={cn(
          'sticky top-0 z-40 w-full border-b border-line bg-surface/90 shadow-nav backdrop-blur-xl',
          isHome && 'hidden lg:block',
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-5">
          {/* Left: menu, logo, location */}
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3 md:flex-initial">
            <button
              type="button"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink-soft transition hover:bg-canvas hover:text-ink lg:hidden"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden shrink-0 md:block lg:w-[228px]">
              <Logo />
            </div>
            <div className="min-w-0 md:hidden">
              <LocationSelector compact />
            </div>
            <div className="hidden md:block">
              <LocationSelector />
            </div>
          </div>

          {/* Center: search bar (desktop / tablet) */}
          <div className="relative hidden flex-1 max-w-xl md:block">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
            <input
              placeholder="Search neighbours, food, listings, businesses…"
              className="input h-10 bg-canvas/70 pl-10 focus:bg-surface"
            />
          </div>

          {/* Right: actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              to="/app/create"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-sm shadow-primary/25 transition hover:bg-primary-600 sm:w-auto sm:gap-1.5 sm:px-3.5 sm:text-sm sm:font-semibold"
              aria-label="Create"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Create</span>
            </Link>

            <Link
              to="/app/cart"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink-soft transition hover:bg-canvas hover:text-ink"
              aria-label="Cart"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-secondary px-1 text-[10px] font-bold text-white ring-2 ring-surface">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink-soft transition hover:bg-canvas hover:text-ink"
              aria-label="Notifications"
            >
              <Bell className="h-[18px] w-[18px]" />
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white ring-2 ring-surface">
                2
              </span>
            </button>

            <Link
              to="/app/chat"
              className="relative hidden h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink-soft transition hover:bg-canvas hover:text-ink sm:flex"
              aria-label="Messages"
            >
              <MessageCircle className="h-[18px] w-[18px]" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-secondary ring-2 ring-surface" />
            </Link>

            <ProfileMenu />
          </div>
        </div>
      </header>

      <div className={cn('mx-auto flex max-w-[1440px] gap-5 px-3 sm:px-5', isHome && 'px-0 sm:px-0 lg:px-5')}>
        {/* Left sidebar (desktop) */}
        <aside className="hidden w-[236px] shrink-0 lg:block">
          <div className="sticky top-[84px] flex max-h-[calc(100vh-100px)] flex-col gap-3 pb-4">
            <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto scrollbar-thin pr-1">
              {memberNav.map((item) => (
                <SidebarLink key={item.to} item={item} />
              ))}
            </nav>
            <Link
              to="/app/map"
              className="card flex items-center gap-3 p-3 transition hover:border-primary/30 hover:shadow-pop"
            >
              <img src="/media/radar-live.gif" alt="" className="h-10 w-10 shrink-0 rounded-xl bg-primary/5 p-1" />
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-ink">{neighbourhood.name}</p>
                <p className="text-[11px] font-semibold text-success">{neighbourhood.active} active nearby</p>
              </div>
            </Link>
          </div>
        </aside>

        {/* Main content */}
        <main className={cn('min-w-0 w-full flex-1 py-5 pb-24 lg:pb-8', isHome && 'pt-0 lg:pt-5', fullBleed && 'py-0')}>
          <Outlet context={{ openMenu: () => setMobileNavOpen(true), openNotif: () => setNotifOpen(true) }} />
        </main>

        {/* Right rail (xl) */}
        {!fullBleed && <RightRail />}
      </div>

      {/* Mobile drawer nav */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-dark/50 backdrop-blur-sm animate-fade-in" onClick={() => setMobileNavOpen(false)} />
          <div
            className="absolute left-0 top-0 flex h-[100dvh] w-[min(296px,86vw)] flex-col bg-surface shadow-pop"
            style={{ animation: 'slideInLeft .24s cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            {/* Sticky drawer header + location selector */}
            <div className="shrink-0 border-b border-line bg-surface">
              <div className="flex items-center justify-between px-4 py-3.5 pt-[max(0.875rem,env(safe-area-inset-top))]">
                <Logo />
                <button
                  onClick={() => setMobileNavOpen(false)}
                  aria-label="Close menu"
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-line bg-canvas/70 text-ink-soft transition hover:bg-canvas hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="px-3 pb-3">
                <LocationSelector full />
              </div>
            </div>

            {/* Scrollable navigation items */}
            <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain scrollbar-thin p-3">
              <div className="flex flex-col gap-0.5">
                {memberNav.map((item) => (
                  <SidebarLink key={item.to} item={item} onClick={() => setMobileNavOpen(false)} />
                ))}
              </div>
            </nav>

            {/* Sticky bottom CTA */}
            <div className="shrink-0 border-t border-line bg-surface/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md">
              <Link
                to="/app/create"
                onClick={() => setMobileNavOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-semibold text-white shadow-sm shadow-primary/25 transition hover:bg-primary-600"
              >
                <Plus className="h-4 w-4" /> Create listing or post
              </Link>
            </div>
          </div>
          <style>{`@keyframes slideInLeft { from { transform: translateX(-100%);} to { transform: translateX(0);} }`}</style>
        </div>
      )}

      {/* Floating Cart Bar (appears across pages when cart has items) */}
      {cartCount > 0 && !isCart && (
        <div className="pointer-events-none fixed bottom-20 left-3 right-3 z-30 flex justify-center lg:bottom-6 lg:left-auto lg:right-6">
          <Link
            to="/app/cart"
            className="pointer-events-auto flex w-full max-w-md items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-primary to-primary-700 px-4 py-3 text-white shadow-pop transition hover:brightness-105 lg:w-auto lg:min-w-[300px]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-white/80">{cartCount} item{cartCount > 1 ? 's' : ''} in cart</p>
                <p className="tabular text-sm font-extrabold">{inr(cartSubtotal)}</p>
              </div>
            </div>
            <span className="flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-extrabold text-primary">
              View Cart <ChevronRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      )}

      {/* Mobile bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-line bg-surface/95 shadow-[0_-4px_20px_rgba(24,20,44,0.06)] backdrop-blur-md safe-bottom lg:hidden">
        <div className="mx-auto flex max-w-md items-center justify-around px-2">
          {mobileNav.map((item) =>
            item.center ? (
              <NavLink key={item.to} to={item.to} className="relative -mt-5">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-danger to-[#c43439] text-white shadow-pop ring-4 ring-surface transition active:scale-95">
                  <item.icon className="h-6 w-6" />
                </span>
              </NavLink>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold transition-colors',
                    isActive ? 'text-primary' : 'text-ink-soft',
                  )
                }
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </NavLink>
            ),
          )}
        </div>
      </nav>

      <NotificationPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  )
}
