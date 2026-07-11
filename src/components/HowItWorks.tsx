'use client'

import { Reveal } from "./Reveal"

const steps = [
  {
    num: "01",
    title: "Connect",
    desc: "Link your Solana wallet — keys stay yours.",
    icon: (
      <>
        <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4" />
        <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
        <path d="M18 12a2 2 0 0 0 0 4h3v-4Z" />
      </>
    ),
  },
  {
    num: "02",
    title: "Describe",
    desc: "Set the name, symbol and image.",
    icon: (
      <>
        <polyline points="4 7 4 4 20 4 20 7" />
        <line x1="9" y1="20" x2="15" y2="20" />
        <line x1="12" y1="4" x2="12" y2="20" />
      </>
    ),
  },
  {
    num: "03",
    title: "Forge",
    desc: "Mint SPL Token-2022 on-chain in seconds.",
    icon: (
      <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
    ),
  },
  {
    num: "04",
    title: "Live",
    desc: "Your token is live on Devnet. Share it.",
    icon: (
      <>
        <path d="M21.801 10A10 10 0 1 1 17 3.335" />
        <path d="m9 11 3 3L22 4" />
      </>
    ),
  },
]

export const HowItWorks = () => {
  return (
    <section id="how" className="mx-auto max-w-[1160px] px-4 py-[clamp(48px,7vw,84px)] sm:px-6">
      <Reveal className="mb-[clamp(28px,4vw,48px)] text-center">
        <div className="font-mono text-[12.5px] uppercase tracking-[0.14em] text-tf-accent">How it works</div>
        <h2 className="mt-3 text-[clamp(26px,4vw,38px)] font-bold tracking-tight">Four steps, start to on-chain</h2>
      </Reveal>

      <div className="flex flex-col items-stretch gap-3.5 md:flex-row md:gap-6">
        {steps.map((s, i) => (
          <Reveal key={s.num} delay={i * 0.06} className="relative min-w-0 flex-1">
            <div className="group relative z-10 h-full rounded-[14px] border border-tf-border bg-tf-surface p-5 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-tf-border-strong hover:shadow-[0_8px_32px_rgba(0,0,0,.45)]">
              <div className="mb-3.5 flex items-center justify-between">
                <span className="grid h-[42px] w-[42px] place-items-center rounded-[11px] border border-tf-border-strong bg-tf-surface-2 text-tf-accent">
                  <svg width="20" height="20" viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    {s.icon}
                  </svg>
                </span>
                <span className="font-mono text-[26px] font-bold text-tf-surface-3">{s.num}</span>
              </div>
              <div className="text-lg font-bold tracking-tight">{s.title}</div>
              <div className="mt-1.5 text-[14.5px] leading-normal text-tf-muted">{s.desc}</div>
            </div>
            {i < steps.length - 1 && (
              <div className="absolute right-[-30px] top-1/2 hidden h-0.5 w-12 -translate-y-1/2 bg-tf-border-strong md:block">
                <span
                  className={`absolute top-1/2 h-3 w-3 -mt-1.5 animate-tf-beam-seg-${i} rounded-full bg-tf-accent`}
                  style={{ boxShadow: "0 0 14px var(--tf-accent)" }}
                />
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
