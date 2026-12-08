import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] py-12 text-[var(--muted)]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
        <div>
          <Link href="/" className="flex items-center gap-2 text-lg font-bold text-[var(--text)]">
            <Sparkles className="h-5 w-5 text-indigo-500" />
            PixelMart
          </Link>
          <p className="mt-3 text-sm leading-relaxed">
            Curated multi-vendor digital marketplace for UI kits, templates, code assets, and creative resources.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[var(--text)]">Marketplace</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/explore" className="hover:text-[var(--text)]">Explore Products</Link></li>
            <li><Link href="/become-seller" className="hover:text-[var(--text)]">Become a Seller</Link></li>
            <li><Link href="/about" className="hover:text-[var(--text)]">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-[var(--text)]">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[var(--text)]">Legal</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/privacy" className="hover:text-[var(--text)]">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-[var(--text)]">Terms & Conditions</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[var(--text)]">Contact</h3>
          <p className="mt-3 text-sm">support@pixelmart.dev</p>
          <p className="mt-1 text-sm">Dhaka, Bangladesh</p>
          <div className="mt-3 flex gap-4 text-xs">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[var(--text)]">GitHub</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[var(--text)]">X / Twitter</a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-[var(--border)] px-4 pt-6 text-center text-xs">
        © {new Date().getFullYear()} PixelMart. All rights reserved.
      </div>
    </footer>
  );
}
