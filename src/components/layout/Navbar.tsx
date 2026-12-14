/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Sticky Obsidian & Brass navigation bar with silky smooth animated mobile dropdown menu and backdrop dismissal.
 */

'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile dropdown cleanly on Escape key
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--border-subtle)] bg-canvas/85 backdrop-blur-md">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
        >
          <a
            href="#hero"
            onClick={() => setMobileOpen(false)}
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
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-subtle)] text-foreground transition-colors hover:border-[var(--border-strong)] hover:text-brass md:hidden"
          >
            <Menu
              aria-hidden="true"
              className={`absolute h-5 w-5 transition-all duration-200 ease-out motion-reduce:transition-none ${
                mobileOpen
                  ? 'rotate-90 scale-75 opacity-0'
                  : 'rotate-0 scale-100 opacity-100'
              }`}
            />
            <X
              aria-hidden="true"
              className={`absolute h-5 w-5 transition-all duration-200 ease-out motion-reduce:transition-none ${
                mobileOpen
                  ? 'rotate-0 scale-100 opacity-100'
                  : '-rotate-90 scale-75 opacity-0'
              }`}
            />
          </button>
        </nav>

        {/* Smooth CSS Grid accordion dropdown */}
        <div
          id="mobile-nav-menu"
          aria-hidden={!mobileOpen}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:hidden ${
            mobileOpen
              ? 'grid-rows-[1fr] opacity-100 border-t border-[var(--border-subtle)]'
              : 'pointer-events-none grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden bg-canvas/95 backdrop-blur-xl">
            <div
              className={`px-4 py-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                mobileOpen ? 'translate-y-0' : '-translate-y-2'
              }`}
            >
              <ul className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link, index) => (
                  <li
                    key={link.href}
                    style={{
                      transitionDelay: mobileOpen ? `${index * 35}ms` : '0ms',
                    }}
                    className={`transition-all duration-250 ease-out motion-reduce:transition-none ${
                      mobileOpen
                        ? 'translate-y-0 opacity-100'
                        : '-translate-y-1.5 opacity-0'
                    }`}
                  >
                    <a
                      href={link.href}
                      tabIndex={mobileOpen ? 0 : -1}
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
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                style={{
                  transitionDelay: mobileOpen ? `${NAV_LINKS.length * 35}ms` : '0ms',
                }}
                className={`mt-3 flex min-h-[44px] w-full items-center justify-center rounded-full border border-[var(--border-strong)] bg-brass px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-canvas transition-all duration-250 ease-out hover:bg-brass-bright motion-reduce:transition-none ${
                  mobileOpen
                    ? 'translate-y-0 opacity-100'
                    : '-translate-y-1.5 opacity-0'
                }`}
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Smooth translucent backdrop so tapping outside closes the menu */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-30 bg-canvas/50 backdrop-blur-[2px] transition-opacity duration-300 ease-out motion-reduce:transition-none md:hidden ${
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
    </>
  );
}
