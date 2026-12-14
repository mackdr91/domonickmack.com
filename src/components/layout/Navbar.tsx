/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Sticky Obsidian & Brass navigation bar with accessible mobile menu toggle.
 */

'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--border-subtle)] bg-canvas/80 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 font-display text-sm font-semibold tracking-wider text-foreground uppercase transition-colors hover:text-brass"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-brass shadow-[0_0_10px_rgba(212,175,106,0.7)]"
          />
          <span>DM</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-brass"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full border border-[var(--border-strong)] bg-surface px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-brass transition-colors hover:bg-brass hover:text-canvas md:inline-flex"
        >
          Get in Touch
        </a>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-subtle)] text-foreground transition-colors hover:border-[var(--border-strong)] hover:text-brass md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[var(--border-subtle)] bg-canvas/95 px-4 py-4 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-surface hover:text-brass"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-full border border-[var(--border-strong)] bg-brass px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-canvas transition-colors hover:bg-brass-bright"
          >
            Get in Touch
          </a>
        </div>
      )}
    </header>
  );
}
