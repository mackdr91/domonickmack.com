/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Minimal Obsidian & Brass footer with copyright and back-to-top link.
 */

import { ArrowUp } from 'lucide-react';

interface FooterProps {
  fullName: string;
}

export function Footer({ fullName }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-canvas py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p className="font-mono text-xs text-muted">
          &copy; {year} {fullName}. Crafted in Obsidian &amp; Brass.
        </p>

        <a
          href="#hero"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-brass"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
