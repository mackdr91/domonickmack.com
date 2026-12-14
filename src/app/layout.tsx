/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Root Next.js App Router layout configuring typography, SEO metadata, and dark Obsidian studio theme.
 */

import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://domonickmack.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Domonick Mack — Datacenter Technician, System Admin & Builder',
  description:
    'Interactive 3D personal portfolio of Domonick Mack: Datacenter Technician, System Admin, AI-Assisted Indie Software Developer, Cybersecurity Enthusiast, and Network Engineer.',
  openGraph: {
    title: 'Domonick Mack',
    description:
      'Datacenter Technician · System Admin · AI-Assisted Indie Software Developer · Cybersecurity Enthusiast · Network Engineer',
    url: siteUrl,
    siteName: 'domonickmack.com',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#0A0B0D',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-elevated focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:ring-2 focus:ring-brass"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
