
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Sparkles,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  ShieldCheck,
  Store,
  Loader2,
} from 'lucide-react';

import { useApp } from '@/providers/AppProviders';
import { authClient } from '@/lib/auth-client';
import { apiFetch } from '@/lib/api';
import { Category } from '@/types';
import { toast } from 'sonner';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const { user, refreshUser, theme, toggleTheme } = useApp();

  const [open, setOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [loadingRole, setLoadingRole] = useState<string | null>(null);

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => apiFetch<Category[]>('/categories'),
  });

  const dashboardHref =
    user?.role === 'admin'
      ? '/dashboard/admin'
      : user?.role === 'seller'
        ? '/dashboard/seller'
        : '/dashboard/buyer';

  // Demo accounts
  const demoAccounts = [
    {
      role: 'Demo Admin',
      email: 'admin@gmail.com',
      password: '123456Rr',
      icon: ShieldCheck,
    },
    {
      role: 'Demo Seller',
      email: 'seller@gmail.com',
      password: '123456Rr',
      icon: Store,
    },
  ];

  // Direct Demo Login
  const handleDemoLogin = async (
    account: (typeof demoAccounts)[number],
  ) => {
    if (loadingRole) return;

    try {
      setLoadingRole(account.role);

      const result = await authClient.signIn.email({
        email: account.email,
        password: account.password,
      });

      if (result.error) {
        throw new Error(
          result.error.message || 'Demo login failed',
        );
      }

      // Refresh logged-in user information
      await refreshUser();

      // Close dropdowns
      setDemoOpen(false);
      setOpen(false);
      setUserMenuOpen(false);

      // No redirect after demo login
      toast.success(
        `${account.role} logged in successfully!`,
      );
    } catch (error) {
      console.error('Demo login failed:', error);

      toast.error(
        error instanceof Error
          ? error.message
          : 'Unable to login with demo account',
      );
    } finally {
      setLoadingRole(null);
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await authClient.signOut();
      await refreshUser();

      setUserMenuOpen(false);
      setOpen(false);

      toast.success('Logged out successfully');
      router.push('/');
    } catch (error) {
      console.error('Logout failed:', error);
      toast.error('Logout failed. Please try again.');
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">

        {/* Logo and Navigation */}
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-bold tracking-tight text-[var(--text)]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </span>
            PixelMart
          </Link>

          <nav className="hidden items-center gap-5 lg:flex">
            <Link
              href="/explore"
              className={`text-sm font-medium transition-colors ${pathname === '/explore'
                ? 'text-indigo-600 dark:text-indigo-400'
                : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
            >
              Explore Products
            </Link>
            <Link
              href="/about"
              className={`text-sm font-medium transition-colors ${pathname === '/explore'
                ? 'text-indigo-600 dark:text-indigo-400'
                : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className={`text-sm font-medium transition-colors ${pathname === '/explore'
                ? 'text-indigo-600 dark:text-indigo-400'
                : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
            >
              Contact
            </Link>

            {/* Categories Dropdown */}
            <div className="relative">
              {/* <button
                onClick={() => setCatOpen(!catOpen)}
                onBlur={() =>
                  setTimeout(() => setCatOpen(false), 150)
                }
                className="flex items-center gap-1 text-sm font-medium text-[var(--muted)] hover:text-[var(--text)]"
              >
                Categories
                <ChevronDown className="h-3.5 w-3.5" />
              </button> */}

              {catOpen && (
                <div className="absolute left-0 top-9 w-56 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-lg">
                  {categories?.length ? (
                    categories.map((category) => (
                      <Link
                        key={category._id}
                        href={`/explore?category=${category._id}`}
                        onClick={() => setCatOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm text-[var(--text)] hover:bg-[var(--surface-muted)]"
                      >
                        {category.name}
                      </Link>
                    ))
                  ) : (
                    <Link
                      href="/explore"
                      className="block rounded-lg px-3 py-2 text-sm text-[var(--muted)]"
                    >
                      All Digital Assets
                    </Link>
                  )}
                </div>
              )}
            </div>

            <Link
              href="/become-seller"
              className={`text-sm font-medium transition-colors ${pathname === '/become-seller'
                ? 'text-indigo-600 dark:text-indigo-400'
                : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
            >
              Become a Seller
            </Link>
          </nav>
        </div>

        {/* Desktop Demo Accounts */}
        <div className="relative hidden xl:block">
          <button
            onClick={() => setDemoOpen(!demoOpen)}
            className="flex items-center gap-2 rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-3.5 py-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-500/10 dark:text-indigo-400"
          >
            <Sparkles className="h-4 w-4" />

            Demo Accounts

            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${demoOpen ? 'rotate-180' : ''
                }`}
            />
          </button>

          {demoOpen && (
            <div className="absolute right-0 top-12 z-50 w-72 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-xl">
              <div className="mb-3">
                <p className="text-sm font-bold text-[var(--text)]">
                  Try PixelMart
                </p>

                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  Explore the platform using demo accounts.
                </p>
              </div>

              {demoAccounts.map((account) => {
                const Icon = account.icon;
                const isLoading = loadingRole === account.role;

                return (
                  <div
                    key={account.role}
                    className="mb-2 rounded-lg border border-[var(--border)] p-3 last:mb-0"
                  >
                    <div className="mb-3 flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500">
                        <Icon className="h-4 w-4" />
                      </span>

                      <span className="text-sm font-semibold text-[var(--text)]">
                        {account.role}
                      </span>
                    </div>

                    <button
                      onClick={() => handleDemoLogin(account)}
                      disabled={!!loadingRole}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          Logging in...
                        </>
                      ) : (
                        `Login as ${account.role.replace('Demo ', '')}`
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--muted)] transition hover:text-[var(--text)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm font-medium text-[var(--text)] transition hover:bg-[var(--surface-muted)]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  {user?.name?.charAt(0)?.toUpperCase()}
                </span>

                <span className="max-w-[100px] truncate">
                  {user.name}
                </span>

                <ChevronDown className="h-3.5 w-3.5 text-[var(--muted)]" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-11 z-50 w-48 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg">
                  <Link
                    href={dashboardHref}
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[var(--text)] hover:bg-[var(--surface-muted)]"
                  >
                    <LayoutDashboard className="h-4 w-4 text-indigo-500" />
                    Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-500 hover:bg-rose-500/10"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl px-3 py-1.5 text-sm font-medium text-[var(--muted)] hover:text-[var(--text)]"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-xl bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-[var(--muted)] transition hover:bg-[var(--surface-muted)] md:hidden"
          aria-label="Toggle menu"
        >
          {open ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">

            <Link
              href="/explore"
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-[var(--text)]"
            >
              Explore Products
            </Link>

            {/* Mobile Categories */}
            <div>
              <button
                onClick={() => setCatOpen(!catOpen)}
                className="flex w-full items-center justify-between text-left text-sm font-medium text-[var(--text)]"
              >
                Categories

                <ChevronDown
                  className={`h-4 w-4 transition-transform ${catOpen ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {catOpen && (
                <div className="mt-2 space-y-1 pl-3">
                  {categories?.length ? (
                    categories.map((category) => (
                      <Link
                        key={category._id}
                        href={`/explore?category=${category._id}`}
                        onClick={() => {
                          setCatOpen(false);
                          setOpen(false);
                        }}
                        className="block rounded-lg px-3 py-2 text-sm text-[var(--muted)] hover:bg-[var(--surface-muted)]"
                      >
                        {category.name}
                      </Link>
                    ))
                  ) : (
                    <Link
                      href="/explore"
                      onClick={() => setOpen(false)}
                      className="block px-3 py-2 text-sm text-[var(--muted)]"
                    >
                      All Digital Assets
                    </Link>
                  )}
                </div>
              )}
            </div>

            <Link
              href="/become-seller"
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-[var(--text)]"
            >
              Become a Seller
            </Link>

            {/* Mobile Demo Accounts */}
            <div className="rounded-xl border border-[var(--border)] p-3">
              <div className="mb-3 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-indigo-500" />

                <p className="text-sm font-semibold text-[var(--text)]">
                  Demo Accounts
                </p>
              </div>

              {demoAccounts.map((account) => {
                const Icon = account.icon;
                const isLoading = loadingRole === account.role;

                return (
                  <div
                    key={account.role}
                    className="mb-3 rounded-lg bg-[var(--surface-muted)] p-3 last:mb-0"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-indigo-500" />

                      <p className="text-sm font-semibold text-[var(--text)]">
                        {account.role}
                      </p>
                    </div>

                    <button
                      onClick={() => handleDemoLogin(account)}
                      disabled={!!loadingRole}
                      className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          Logging in...
                        </>
                      ) : (
                        `Login as ${account.role.replace('Demo ', '')}`
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 text-left text-sm text-[var(--muted)]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}

              Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
            </button>

            {/* Mobile User Actions */}
            {user ? (
              <>
                <Link
                  href={dashboardHref}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 text-sm font-semibold text-indigo-500"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-left text-sm font-medium text-rose-500"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex gap-3 border-t border-[var(--border)] pt-3">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="text-sm text-[var(--muted)]"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="text-sm font-semibold text-indigo-500"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
