import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' });

export const metadata: Metadata = {
  title: 'PixelMart — Multi-Vendor Digital Product Marketplace',
  description: 'Discover premium UI kits, templates, code assets, and creative digital products.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} dark`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
