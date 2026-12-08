'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster, toast } from 'sonner';
import { AppUser, Product, User } from '@/types';
import { apiFetch } from '@/lib/api';
import { authClient } from '@/lib/auth-client';

interface AppContextValue {
  user: AppUser | null;
  isLoadingUser: boolean;
  refreshUser: () => Promise<void>;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const [user, setUser] = useState<AppUser | null>(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  const { data: sessionData, isPending: isSessionPending } = authClient.useSession();

  const refreshUser = async () => {
    try {
      setIsLoadingUser(true);
      const me = await apiFetch<AppUser>('/users/me');
      setUser(me);
    } catch {
      setUser(null);
    } finally {
      setIsLoadingUser(false);
    }
  };

  useEffect(() => {
    if (!isSessionPending) {
      if (sessionData?.user) {
        refreshUser();
      } else {
        setUser(null);
        setIsLoadingUser(false);
      }
    }
  }, [sessionData, isSessionPending]);

  useEffect(() => {
    try {
      const savedWish = localStorage.getItem('pixelmart_wishlist');
      if (savedWish) setWishlist(JSON.parse(savedWish));
      const savedTheme = localStorage.getItem('pixelmart_theme') as 'light' | 'dark' | null;
      if (savedTheme) {
        setTheme(savedTheme);
        document.documentElement.classList.toggle('dark', savedTheme === 'dark');
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    try {
      localStorage.setItem('pixelmart_theme', next);
    } catch {
      // ignore
    }
  };

  const toggleWishlist = (productId: string) => {
    const exists = wishlist.includes(productId);
    const next = exists ? wishlist.filter((id) => id !== productId) : [...wishlist, productId];
    setWishlist(next);
    toast.success(exists ? 'Removed from wishlist' : 'Saved to wishlist');
    try {
      localStorage.setItem('pixelmart_wishlist', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <AppContext.Provider
        value={{
          user,
          isLoadingUser,
          refreshUser,
          wishlist,
          toggleWishlist,
          theme,
          toggleTheme,
        }}
      >
        {children}
        <Toaster richColors position="top-right" theme={theme} />
      </AppContext.Provider>
    </QueryClientProvider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProviders');
  return ctx;
}
