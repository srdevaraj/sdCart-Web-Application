import { useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Search,
  ShoppingCart,
  User as UserIcon,
  X,
  ArrowUpRight,
} from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

import { Logo } from '@/components/common/logo'
import { isAdminUser, useAuthStore } from '@/features/auth/auth-store'
import { useCartCount } from '@/features/cart/hooks'
import { authService } from '@/services/auth'
import { cn } from '@/lib/utils'
import { getInitials } from '@/utils/format'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/products' },
  { label: 'Categories', to: '/categories' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export function Header() {
  const navigate = useNavigate()

  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')

  const cartCount = useCartCount()

  const user = useAuthStore((s) => s.user)
  const isAuthed = useAuthStore((s) => s.isAuthenticated)
  const logout = useAuthStore((s) => s.logout)

  function submitSearch(e: FormEvent) {
    e.preventDefault()

    const q = query.trim()

    if (!q) return

    setSearchOpen(false)
    setMobileOpen(false)

    navigate(`/products?q=${encodeURIComponent(q)}`)

    setQuery('')
  }

  async function handleLogout() {
    await authService.logout()

    logout()

    toast.success('You have been signed out')

    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* ============================================================
          PREMIUM ANNOUNCEMENT BAR
      ============================================================ */}
      <div className="announcement-bar relative overflow-hidden text-white">
        {/* Ambient background glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-1/2 h-24 w-48 -translate-y-1/2 rounded-full bg-blue-500/25 blur-3xl animate-pulse" />

          <div
            className="absolute -right-24 top-1/2 h-24 w-48 -translate-y-1/2 rounded-full bg-violet-500/25 blur-3xl animate-pulse"
            style={{ animationDelay: '1s' }}
          />

          <div className="announcement-light absolute inset-y-0 left-0 w-1/3" />
        </div>

        {/* Moving announcement */}
        <div className="relative flex h-10 items-center overflow-hidden">
          <div className="announcement-marquee flex shrink-0 items-center whitespace-nowrap">
            {/* Announcement 1 */}
            <div className="announcement-item flex items-center gap-3 px-10 text-[11px] font-medium tracking-wide sm:text-xs">
              <span className="text-white/90">
                Free shipping on orders over{' '}
                <span className="announcement-gradient-text font-bold">
                  ₹50
                </span>
              </span>

              <span className="announcement-separator">•</span>

              <span className="text-white/75">
                30-day{' '}
                <span className="font-semibold text-white">
                  easy returns
                </span>
              </span>

              <span className="announcement-separator">•</span>

              <span className="font-semibold text-cyan-300">
                Shop smarter. Live better.
              </span>

              <ArrowUpRight className="h-3.5 w-3.5 text-cyan-300 drop-shadow-[0_0_7px_rgba(103,232,249,0.7)]" />
            </div>

            {/* Announcement 2 */}
            <div className="announcement-item flex items-center gap-3 px-10 text-[11px] font-medium tracking-wide sm:text-xs">
              <span className="text-white/90">
                Free shipping on orders over{' '}
                <span className="announcement-gradient-text font-bold">
                  ₹50
                </span>
              </span>

              <span className="announcement-separator">•</span>

              <span className="text-white/75">
                30-day{' '}
                <span className="font-semibold text-white">
                  easy returns
                </span>
              </span>

              <span className="announcement-separator">•</span>

              <span className="font-semibold text-cyan-300">
                Shop smarter. Live better.
              </span>

              <ArrowUpRight className="h-3.5 w-3.5 text-cyan-300 drop-shadow-[0_0_7px_rgba(103,232,249,0.7)]" />
            </div>

            {/* Announcement 3 */}
            <div className="announcement-item flex items-center gap-3 px-10 text-[11px] font-medium tracking-wide sm:text-xs">
              <span className="text-white/90">
                Free shipping on orders over{' '}
                <span className="announcement-gradient-text font-bold">
                  ₹50
                </span>
              </span>

              <span className="announcement-separator">•</span>

              <span className="text-white/75">
                30-day{' '}
                <span className="font-semibold text-white">
                  easy returns
                </span>
              </span>

              <span className="announcement-separator">•</span>

              <span className="font-semibold text-cyan-300">
                Shop smarter. Live better.
              </span>

              <ArrowUpRight className="h-3.5 w-3.5 text-cyan-300 drop-shadow-[0_0_7px_rgba(103,232,249,0.7)]" />
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================
          MAIN HEADER
      ============================================================ */}
      <div className="border-b border-border/60 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/75">
        <div className="container flex h-16 items-center justify-between gap-4">
          {/* Left: Mobile Menu + Brand Logo */}
          <div className="flex items-center gap-2.5 lg:flex-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-full text-foreground lg:hidden"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>

            <Logo className="[&_img]:h-10 [&_img]:w-10 [&_img]:rounded-xl transition-opacity duration-200 hover:opacity-85" />
          </div>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Main"
            className="hidden items-center justify-center lg:flex"
          >
            <div className="flex items-center gap-1 rounded-full border border-border/60 bg-muted/50 p-1 shadow-sm">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-all duration-200',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                      isActive
                        ? 'bg-background font-semibold text-primary shadow-sm ring-1 ring-border/50'
                        : 'text-muted-foreground hover:bg-background/60 hover:text-foreground',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </nav>

          {/* Right: Search, Wishlist, Cart & Account Actions */}
          <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-2 lg:flex-1">
            {/* Search */}
            {searchOpen ? (
              <form
                onSubmit={submitSearch}
                className="flex items-center gap-1.5 animate-in fade-in slide-in-from-right-2 duration-200"
                role="search"
              >
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search products..."
                    aria-label="Search products"
                    className="h-9 w-40 rounded-full border-border bg-muted/50 pl-9 pr-3 text-sm transition-all duration-200 focus-visible:w-48 focus-visible:bg-background sm:w-48 sm:focus-visible:w-56"
                  />
                </div>

                <Button
                  type="submit"
                  size="icon"
                  className="h-9 w-9 shrink-0 rounded-full shadow-sm"
                  aria-label="Search"
                >
                  <Search className="h-4 w-4" />
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setSearchOpen(false)}
                  className="h-9 w-9 shrink-0 rounded-full text-muted-foreground hover:text-foreground"
                  aria-label="Close search"
                >
                  <X className="h-4 w-4" />
                </Button>
              </form>
            ) : (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setSearchOpen(true)}
                className="h-9 w-9 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                aria-label="Open search"
              >
                <Search className="h-[18px] w-[18px]" />
              </Button>
            )}

            {/* Wishlist */}
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="group h-9 w-9 rounded-full text-muted-foreground hover:bg-rose-500/10 hover:text-rose-500"
              aria-label="Wishlist"
            >
              <Link to="/account/wishlist">
                <Heart className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-105" />
              </Link>
            </Button>

            {/* Cart */}
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="group relative h-9 w-9 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label={`Cart, ${cartCount} items`}
            >
              <Link to="/cart">
                <ShoppingCart className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-105" />

                {cartCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-background bg-primary px-1 text-[10px] font-bold text-primary-foreground shadow-sm">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </Link>
            </Button>

            {/* Authenticated User / Guest Actions */}
            {isAuthed && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="ml-0.5 h-9 w-9 rounded-full p-0"
                    aria-label="Account menu"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground shadow-sm ring-2 ring-primary/15 transition-transform duration-200 hover:scale-105">
                      {getInitials(user.firstName, user.lastName)}
                    </span>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  sideOffset={10}
                  className="w-64 rounded-2xl border-border/80 bg-popover/95 p-2 shadow-xl backdrop-blur-xl"
                >
                  <DropdownMenuLabel className="rounded-xl bg-muted/60 p-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-xs font-bold text-primary-foreground shadow-sm">
                        {getInitials(user.firstName, user.lastName)}
                      </div>

                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-foreground">
                          {`${user.firstName} ${user.lastName}`}
                        </div>

                        <div className="truncate text-xs font-normal text-muted-foreground">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </DropdownMenuLabel>

                  <DropdownMenuSeparator className="my-2" />

                  <DropdownMenuItem
                    asChild
                    className="cursor-pointer rounded-xl px-3 py-2.5"
                  >
                    <Link to="/account/profile">
                      <UserIcon className="mr-2 h-4 w-4 text-primary" />
                      Profile
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    asChild
                    className="cursor-pointer rounded-xl px-3 py-2.5"
                  >
                    <Link to="/account/orders">
                      <Package className="mr-2 h-4 w-4 text-primary" />
                      My Orders
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    asChild
                    className="cursor-pointer rounded-xl px-3 py-2.5"
                  >
                    <Link to="/account/wishlist">
                      <Heart className="mr-2 h-4 w-4 text-rose-500" />
                      Wishlist
                    </Link>
                  </DropdownMenuItem>

                  {isAdminUser(user) && (
                    <>
                      <DropdownMenuSeparator className="my-2" />

                      <DropdownMenuItem
                        asChild
                        className="cursor-pointer rounded-xl bg-primary/10 px-3 py-2.5 font-medium text-primary focus:bg-primary/15"
                      >
                        <Link to="/admin">
                          <LayoutDashboard className="mr-2 h-4 w-4" />
                          Admin Dashboard
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}

                  <DropdownMenuSeparator className="my-2" />

                  <DropdownMenuItem
                    onClick={() => void handleLogout()}
                    className="cursor-pointer rounded-xl px-3 py-2.5 text-destructive focus:bg-destructive/10 focus:text-destructive"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden items-center gap-1.5 pl-1 sm:flex">
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="h-9 rounded-full px-4 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  <Link to="/login">Sign in</Link>
                </Button>

                <Button
                  asChild
                  size="sm"
                  className="h-9 rounded-full px-4 text-sm font-semibold shadow-sm"
                >
                  <Link to="/register">Create account</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ============================================================
          MOBILE MENU
      ============================================================ */}
      {mobileOpen && (
        <div className="border-b border-border/60 bg-background/95 shadow-lg backdrop-blur-xl lg:hidden">
          <nav
            aria-label="Mobile"
            className="container flex flex-col gap-1 py-4"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary/10 font-semibold text-primary'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && <ArrowUpRight className="h-4 w-4 text-primary" />}
                  </>
                )}
              </NavLink>
            ))}

            {!isAuthed && (
              <div className="mt-3 flex gap-2 border-t border-border pt-4">
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="h-10 flex-1 rounded-full"
                >
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                  >
                    Sign in
                  </Link>
                </Button>

                <Button
                  asChild
                  size="sm"
                  className="h-10 flex-1 rounded-full shadow-sm"
                >
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                  >
                    Create account
                  </Link>
                </Button>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}