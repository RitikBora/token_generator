'use client'

import { Logo } from "./Logo"
import { Reveal } from "./Reveal"

export const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-tf-border bg-tf-surface">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(900px 420px at 50% 120%, rgba(255,62,165,.14), transparent 60%)" }}
      />
      <div className="relative mx-auto max-w-[900px] px-4 py-[clamp(56px,9vw,96px)] text-center sm:px-6">
        <Reveal>
          <h2 className="text-[clamp(30px,5.5vw,52px)] font-bold leading-[1.05] tracking-tight">Ready to forge?</h2>
          <p className="mx-auto mt-4 max-w-[44ch] text-[clamp(15px,2vw,18px)] text-tf-muted">
            Your token, on-chain in under a minute. Bring a wallet — we&apos;ll bring the SOL.
          </p>
          <a
            href="#mint"
            className="relative mt-7 inline-flex items-center gap-2.5 overflow-hidden rounded-[11px] bg-gradient-to-br from-tf-accent-hi via-tf-accent to-tf-accent-lo px-8 py-4 text-[16.5px] font-bold text-tf-on glow-accent"
          >
            <span className="tf-btn-shine" />
            <span className="relative">Mint your token</span>
            <svg width="18" height="18" viewBox="0 0 24 24" className="relative fill-none stroke-current" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </Reveal>
      </div>
      <div className="relative border-t border-tf-border bg-tf-bg/50">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Logo size={30} iconSize={16} />
            <span className="text-[15px] font-bold">TokenForge</span>
            <span className="ml-1 rounded-full border border-tf-border px-2.5 py-[3px] font-mono text-[11.5px] text-tf-dim">
              Devnet · not for production
            </span>
          </div>
          <a
            href="https://github.com/RitikBora/token_generator"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 text-sm text-tf-muted transition-colors hover:text-tf-text"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
