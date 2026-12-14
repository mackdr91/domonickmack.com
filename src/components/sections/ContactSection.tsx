/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Accessible Contact section with one-click copyable email, social links, and validated mailto message composer.
 */

'use client';

import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import type { SocialLink } from '@/types/portfolio';

interface ContactSectionProps {
  email: string;
  socials: SocialLink[];
}

export function ContactSection({ email, socials }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email, and message before sending.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );

    setSubmitted(true);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--border-subtle)] bg-surface/40 py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.26em] text-brass">
                04 / Contact
              </span>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
              >
                Let&apos;s build something resilient.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                Whether you&apos;re looking to collaborate on infrastructure,
                network architecture, cybersecurity tooling, or an AI-assisted
                indie product, feel free to reach out directly.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-surface p-4 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                  <a
                    href={`mailto:${email}`}
                    className="break-all font-mono text-sm text-foreground hover:text-brass sm:truncate"
                  >
                    {email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-elevated px-3.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-[var(--border-strong)] hover:text-brass"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap gap-3">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-[var(--border-subtle)] bg-surface px-4 py-2.5 font-mono text-xs text-foreground transition-colors hover:border-[var(--border-strong)] hover:text-brass"
                  >
                    {social.label} &middot;{' '}
                    <span className="text-muted">{social.handle}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[var(--border-subtle)] bg-surface p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-elevated px-3.5 py-2.5 text-base text-foreground placeholder:text-muted/60 focus:border-brass focus:outline-none sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-elevated px-3.5 py-2.5 text-base text-foreground placeholder:text-muted/60 focus:border-brass focus:outline-none sm:text-sm"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your infrastructure, security, or software project..."
                className="w-full resize-y rounded-lg border border-[var(--border-subtle)] bg-elevated px-3.5 py-2.5 text-base text-foreground placeholder:text-muted/60 focus:border-brass focus:outline-none sm:text-sm"
              />
            </div>

            {error && (
              <p role="alert" className="mt-4 text-xs text-red-400">
                {error}
              </p>
            )}

            {submitted && !error && (
              <p role="status" className="mt-4 text-xs text-brass">
                Opening your email client with your message pre-filled.
              </p>
            )}

            <div className="mt-6 flex items-center justify-end">
              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-brass px-6 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-canvas transition-colors hover:bg-brass-bright sm:w-auto"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
