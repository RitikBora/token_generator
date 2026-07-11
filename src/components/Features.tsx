'use client'

import type { MouseEvent, ReactNode } from "react"
import { Reveal } from "./Reveal"

type Tone = "accent" | "secondary" | "warn"

const toneClasses: Record<Tone, { bg: string; border: string; text: string; glow: string }> = {
  accent: { bg: "bg-tf-accent/10", border: "border-tf-accent/30", text: "text-tf-accent", glow: "rgba(255,62,165,.16)" },
  secondary: { bg: "bg-tf-secondary/10", border: "border-tf-secondary/30", text: "text-tf-secondary", glow: "rgba(0,240,192,.16)" },
  warn: { bg: "bg-tf-warn/10", border: "border-tf-warn/30", text: "text-tf-warn", glow: "rgba(255,225,77,.16)" },
}

const features: { title: string; desc: string; tone: Tone; icon: ReactNode }[] = [
  {
    title: "Token-2022 support",
    desc: "Mint on the latest SPL Token-2022 program — extensions ready.",
    tone: "accent",
    icon: <><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></>,
  },
  {
    title: "On-chain metadata",
    desc: "Name, symbol and image embedded directly on-chain at mint.",
    tone: "accent",
    icon: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" /></>,
  },
  {
    title: "Devnet faucet",
    desc: "Grab test SOL in one click — built right into the app.",
    tone: "warn",
    icon: <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />,
  },
  {
    title: "No CLI, browser-only",
    desc: "No terminal, no config files. Everything runs in your tab.",
    tone: "accent",
    icon: <><polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" /></>,
  },
  {
    title: "Wallet-native",
    desc: "Connect and sign with your wallet. Private keys never leave it.",
    tone: "accent",
    icon: <><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4" /><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" /><path d="M18 12a2 2 0 0 0 0 4h3v-4Z" /></>,
  },
  {
    title: "Open-source",
    desc: "Auditable and forkable. Built in the open on GitHub.",
    tone: "secondary",
    icon: <><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></>,
  },
]

export const Features = () => {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
  }

  return (
    <section id="features" className="mx-auto max-w-[1160px] px-4 py-[clamp(20px,4vw,40px)] pb-[clamp(48px,7vw,84px)] sm:px-6">
      <Reveal className="mb-[clamp(28px,4vw,48px)] text-center">
        <div className="font-mono text-[12.5px] uppercase tracking-[0.14em] text-tf-accent">Built for the ecosystem</div>
        <h2 className="mt-3 text-[clamp(26px,4vw,38px)] font-bold tracking-tight">Everything the mint needs</h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => {
          const tone = toneClasses[f.tone]
          return (
            <Reveal key={f.title} delay={(i % 3) * 0.06}>
              <div
                onMouseMove={onMove}
                className="group relative overflow-hidden rounded-2xl border border-tf-border bg-tf-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-tf-border-strong"
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: `radial-gradient(220px circle at var(--mx,50%) var(--my,50%), ${tone.glow}, transparent 60%)` }}
                />
                <span className={`relative grid h-12 w-12 place-items-center rounded-[13px] border ${tone.bg} ${tone.border} ${tone.text}`}>
                  <svg width="24" height="24" viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    {f.icon}
                  </svg>
                </span>
                <div className="relative mt-[18px] text-[18.5px] font-bold tracking-tight">{f.title}</div>
                <div className="relative mt-2 text-[14.5px] leading-relaxed text-tf-muted">{f.desc}</div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
