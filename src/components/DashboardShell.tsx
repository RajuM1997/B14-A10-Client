
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Menu,
  X,
  Sun,
  Moon,
  ChevronRight,
  LayoutDashboard,
  ShoppingBag,
  Download,
  Star,
  UserRound,
  ShieldCheck,
  Store,
  Package,
  Users,
  ClipboardList,
  Settings,
  CreditCard,
  ChartNoAxesCombined,
  LogOut,
  Loader2,
  PanelsTopLeft,
  type LucideIcon,
} from 'lucide-react';

import { useApp } from '@/providers/AppProviders';
import { UserRole } from '@/types';
import { authClient } from '@/lib/auth-client';

interface NavItem {
  href: string;
  label: string;
}

const navIcons: Record<string, LucideIcon> = {
  Overview: LayoutDashboard,
  'My Purchases': ShoppingBag,
  'My Downloads': Download,
  'My Reviews': Star,
  Profile: UserRound,
  Products: Package,
  Orders: ClipboardList,
  Customers: Users,
  Sellers: Store,
  Analytics: ChartNoAxesCombined,
  Payments: CreditCard,
  Settings,
  Admin: ShieldCheck,
};

export function DashboardShell({
  allowedRoles,
  title,
  navItems,
  children,
}: {
  allowedRoles: UserRole[];
  title: string;
  navItems: NavItem[];
  children: React.ReactNode;
}) {
  const { user, isLoadingUser, theme, toggleTheme } = useApp();

  const router = useRouter();
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {

    if (!isLoadingUser) {
      if (!user) {
        router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      } else if (!allowedRoles.includes(user?.role)) {
        router.replace('/unauthorized');
      }
    }
  }, [user, isLoadingUser, allowedRoles, router, pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);

      await authClient.signOut();

      router.replace('/login');
      router.refresh();
    } catch (error) {
      console.error('Logout failed:', error);
      setIsLoggingOut(false);
    }
  };

  if (isLoadingUser || !user || !allowedRoles.includes(user?.role)) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="h-64 animate-pulse rounded-2xl bg-[var(--surface-muted)]" />
      </div>
    );
  }

  const activeItem = navItems.find((i) => i.href === pathname);

  const renderNavigation = (mobile = false) => (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const active = pathname === item.href;
        const Icon = navIcons[item.label] || LayoutDashboard;

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => mobile && setMobileOpen(false)}
            className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${active
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
              : 'text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]'
              }`}
          >
            <Icon
              className={`h-[18px] w-[18px] shrink-0 transition-transform duration-200 ${active
                ? 'text-white'
                : 'text-[var(--muted)] group-hover:scale-110 group-hover:text-indigo-400'
                }`}
            />

            <span className="flex-1">{item.label}</span>

            {active && (
              <ChevronRight className="h-4 w-4 text-white/80" />
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="">

      {/* ================================= */}
      {/* Full Width Dashboard Navbar      */}
      {/* ================================= */}

      <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--surface)]/90 shadow-sm backdrop-blur-xl">

        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

          {/* Left: Brand & Mobile Menu */}
          <div className="flex min-w-0 items-center gap-3">

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-xl border border-[var(--border)] p-2 text-[var(--text)] transition hover:bg-[var(--surface-muted)] md:hidden"
              aria-label="Toggle dashboard navigation"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

            <Link
              href="/"
              className="flex shrink-0 items-center gap-2.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-600/20">
                <PanelsTopLeft className="h-5 w-5" />
              </div>

              <div className="hidden sm:block">
                <p className="text-base font-extrabold tracking-tight text-[var(--text)]">
                  PixelMart
                </p>
                <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[var(--muted)]">
                  Dashboard
                </p>
              </div>
            </Link>

            {/* Breadcrumb */}
            <div className="ml-2 hidden items-center gap-2 border-l border-[var(--border)] pl-5 sm:flex">
              <span className="text-sm text-[var(--muted)]">
                {title}
              </span>

              <ChevronRight className="h-4 w-4 text-[var(--muted)]" />

              <span className="text-sm font-semibold text-[var(--text)]">
                {activeItem?.label || 'Overview'}
              </span>
            </div>
          </div>

          {/* Right: User Actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title="Toggle theme"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--muted)] transition hover:border-indigo-500/40 hover:text-indigo-500"
            >
              {theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" />
              ) : (
                <Moon className="h-[18px] w-[18px]" />
              )}
            </button>

            {/* User Profile */}
            <div className="hidden items-center gap-2.5 border-l border-[var(--border)] pl-3 sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white ring-2 ring-indigo-500/20">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </div>

              <div className="hidden min-w-0 lg:block">
                <p className="max-w-[130px] truncate text-sm font-semibold text-[var(--text)]">
                  {user.name}
                </p>
                <p className="text-[11px] capitalize text-[var(--muted)]">
                  {user.role} Account
                </p>
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-3 text-sm font-semibold text-red-500 transition hover:border-red-500/40 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-60 sm:px-4"
            >
              {isLoggingOut ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogOut className="h-4 w-4" />
              )}

              <span className="hidden sm:inline">
                {isLoggingOut ? 'Logging out...' : 'Logout'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileOpen && (
          <div className="border-t border-[var(--border)] bg-[var(--surface)] md:hidden">
            <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">

              {/* Mobile User Information */}
              <div className="mb-4 flex items-center gap-3 border-b border-[var(--border)] pb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 font-bold text-white">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[var(--text)]">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-[var(--muted)]">
                    {user.email}
                  </p>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-400">
                    {user.role} Account
                  </span>
                </div>
              </div>

              <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--muted)]">
                {title} Menu
              </p>

              {renderNavigation(true)}

              {/* Mobile Logout */}
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="mt-4 flex w-full items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/5 px-3 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-500/10 disabled:opacity-60"
              >
                {isLoggingOut ? (
                  <Loader2 className="h-[18px] w-[18px] animate-spin" />
                ) : (
                  <LogOut className="h-[18px] w-[18px]" />
                )}

                {isLoggingOut ? 'Logging out...' : 'Logout'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ================================= */}
      {/* Dashboard Content                */}
      {/* ================================= */}

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 md:flex-row sm:px-6 lg:px-8">

        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 md:block">
          <div className="sticky top-24 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">

            {/* User Profile */}
            <div className="border-b border-[var(--border)] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-lg font-bold text-white shadow-lg shadow-indigo-600/20">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[var(--text)]">
                    {user.name}
                  </p>

                  <p className="mt-0.5 truncate text-xs text-[var(--muted)]">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="mt-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                  <ShieldCheck className="h-3 w-3" />
                  {user.role} Account
                </span>
              </div>
            </div>

            {/* Navigation */}
            <div className="p-3">
              <p className="mb-3 px-3 pt-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--muted)]">
                {title} Menu
              </p>

              {renderNavigation()}
            </div>

            {/* Sidebar Footer */}
            <div className="border-t border-[var(--border)] p-4">
              <div className="rounded-xl bg-[var(--surface-muted)] p-3">
                <p className="text-xs font-semibold text-[var(--text)]">
                  {user.role === 'buyer'
                    ? 'Happy Shopping!'
                    : 'Welcome Back!'}
                </p>

                <p className="mt-1 text-[11px] text-[var(--muted)]">
                  Manage your account and activities from here.
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Page Content */}
        <main className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
