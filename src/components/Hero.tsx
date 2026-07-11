'use client'

import type { ReactNode } from "react"
import { Reveal } from "./Reveal"

export const Hero = ({ scrollToGenerator }: { scrollToGenerator: (activeTab: string) => void }) => {
  return (
    <header className="relative mx-auto max-w-[1160px] overflow-hidden px-4 pb-[clamp(30px,5vw,56px)] pt-[clamp(40px,7vw,84px)] text-center sm:px-6">
      {/* drifting bg marks */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <span className="absolute left-[6%] top-[24%] font-mono text-[26px] text-tf-muted/20 animate-tf-float" style={{ animationDuration: "7s" }}>◎</span>
        <span className="absolute right-[9%] top-[16%] font-mono text-xl text-tf-secondary/20 animate-tf-float" style={{ animationDuration: "8.5s", animationDelay: ".8s" }}>Ξ</span>
        <span className="absolute bottom-[14%] left-[14%] font-mono text-[22px] text-tf-warn/20 animate-tf-float" style={{ animationDuration: "9s", animationDelay: "1.4s" }}>$</span>
        <span className="absolute bottom-[20%] right-[13%] font-mono text-2xl text-tf-accent/20 animate-tf-float" style={{ animationDuration: "7.6s", animationDelay: ".4s" }}>₿</span>
      </div>

      <div className="relative z-[1] flex flex-col items-center">
        <Reveal className="inline-flex items-center gap-2.5 rounded-full border border-tf-border-strong bg-tf-surface-2/50 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.12em] text-tf-muted">
          <span className="h-[7px] w-[7px] animate-tf-blink rounded-full bg-tf-secondary" style={{ boxShadow: "0 0 10px var(--tf-secondary)" }} />
          SPL Token-2022 &middot; Devnet faucet built in
        </Reveal>

        <Reveal delay={0.06}>
          <h1 className="mx-auto mt-5 max-w-[14ch] text-[clamp(38px,7.2vw,68px)] font-bold leading-[1.02] tracking-tight">
            Forge your token,<br />right in the{" "}
            <span className="text-tf-accent" style={{ textShadow: "0 0 32px rgba(255,62,165,.5)" }}>browser</span>.
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-[56ch] text-[clamp(15px,1.9vw,18.5px)] leading-[1.55] text-tf-muted">
            Mint custom SPL Token-2022 assets with on-chain name, symbol and image. Connect your wallet, describe your coin, forge it — test SOL on tap. No CLI, no config.
          </p>
        </Reveal>

        <Reveal delay={0.16} className="relative my-[clamp(18px,4vw,34px)] grid place-items-center" >
          <div className="relative grid place-items-center" style={{ width: "min(88vw,380px)", height: "min(88vw,380px)" }}>
            {/* glow pool */}
            <div aria-hidden className="absolute h-[80%] w-[80%] animate-tf-glow-breathe rounded-full blur-[20px]" style={{ background: "radial-gradient(circle,rgba(255,62,165,.5),transparent 66%)" }} />
            {/* orbit rings */}
            <div aria-hidden className="absolute h-[96%] w-[96%] animate-tf-spin rounded-full border border-dashed border-tf-muted/30" style={{ animationDuration: "44s" }} />
            <div aria-hidden className="absolute h-[74%] w-[74%] animate-tf-spin-r rounded-full border border-dotted border-tf-secondary/30" style={{ animationDuration: "34s" }} />

            {/* the coin */}
            <svg viewBox="0 0 200 200" className="relative z-[2] h-[66%] w-[66%]" style={{ filter: "drop-shadow(0 14px 30px rgba(0,0,0,.5))" }} aria-label="TokenForge coin">
              <defs>
                <radialGradient id="face" cx="0.42" cy="0.36" r="0.72">
                  <stop offset="0" stopColor="#FF9BD3" />
                  <stop offset="0.42" stopColor="#FF3EA5" />
                  <stop offset="0.74" stopColor="#B71D71" />
                  <stop offset="1" stopColor="#5B1743" />
                </radialGradient>
                <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#FFC4E6" />
                  <stop offset="0.5" stopColor="#E23990" />
                  <stop offset="1" stopColor="#6E1A50" />
                </linearGradient>
                <linearGradient id="emb" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#FFFFFF" />
                  <stop offset="0.55" stopColor="#FFE9F5" />
                  <stop offset="1" stopColor="#4CFFDA" />
                </linearGradient>
              </defs>

              <polygon points="100,6 147,18.6 181.4,53 194,100 181.4,147 147,181.4 100,194 53,181.4 18.6,147 6,100 18.6,53 53,18.6" fill="url(#rim)" />
              <polygon points="100,20 140,30.7 169.3,60 180,100 169.3,140 140,169.3 100,180 60,169.3 30.7,140 20,100 30.7,60 60,30.7" fill="#3A0E2A" opacity=".55" />

              <g style={{ transformOrigin: "100px 100px" }} className="animate-tf-spin-slow">
                <g stroke="rgba(255,201,231,.5)" strokeWidth="1.4">
                  <line x1="100" y1="24" x2="100" y2="34" /><line x1="138" y1="34" x2="132" y2="42" />
                  <line x1="166" y1="62" x2="158" y2="68" /><line x1="176" y1="100" x2="166" y2="100" />
                  <line x1="166" y1="138" x2="158" y2="132" /><line x1="138" y1="166" x2="132" y2="158" />
                  <line x1="100" y1="176" x2="100" y2="166" /><line x1="62" y1="166" x2="68" y2="158" />
                  <line x1="34" y1="138" x2="42" y2="132" /><line x1="24" y1="100" x2="34" y2="100" />
                  <line x1="34" y1="62" x2="42" y2="68" /><line x1="62" y1="34" x2="68" y2="42" />
                </g>
                <path id="edgeC" d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0" fill="none" />
                <text style={{ fontFamily: "var(--font-mono)", fontSize: "8.4px", letterSpacing: "2.6px", fill: "rgba(255,214,238,.62)" }}>
                  <textPath href="#edgeC">MINT · FORGE · SPL TOKEN-2022 · SOLANA DEVNET · </textPath>
                </text>
              </g>

              <circle cx="100" cy="100" r="66" fill="url(#face)" />
              <circle cx="100" cy="100" r="66" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="1" />
              <circle cx="100" cy="100" r="57" fill="none" stroke="rgba(0,0,0,.28)" strokeWidth="1" />
              <circle cx="100" cy="100" r="52" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1" />

              <g transform="translate(100,98) scale(2.15) translate(-12,-12)">
                <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" fill="url(#emb)" />
              </g>
              <g transform="translate(128,74) scale(0.62) translate(-12,-12)">
                <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" fill="rgba(255,255,255,.75)" />
              </g>

              <clipPath id="fclip"><circle cx="100" cy="100" r="66" /></clipPath>
              <g clipPath="url(#fclip)">
                <rect x="-40" y="-10" width="34" height="220" fill="rgba(255,255,255,.4)" className="animate-tf-shimmer" transform="translate(30,0)" style={{ animationDuration: "5s" }} />
              </g>
            </svg>

            {/* metadata connector marks */}
            <svg viewBox="0 0 380 380" className="pointer-events-none absolute inset-0 z-[3] h-full w-full overflow-visible" aria-hidden>
              <g stroke="var(--tf-secondary)" strokeWidth="1.4" strokeDasharray="3 4">
                <line x1="190" y1="52" x2="190" y2="72" className="animate-tf-recess" style={{ animationDelay: "0s" }} />
                <line x1="311" y1="272" x2="287" y2="258" className="animate-tf-recess" style={{ animationDelay: "2s" }} />
                <line x1="69" y1="272" x2="93" y2="258" className="animate-tf-recess" style={{ animationDelay: "4s" }} />
              </g>
              <g fill="var(--tf-secondary)">
                <circle cx="190" cy="72" r="4" className="animate-tf-recess" style={{ filter: "drop-shadow(0 0 6px var(--tf-secondary))", animationDelay: "0s" }} />
                <circle cx="287" cy="258" r="4" className="animate-tf-recess" style={{ filter: "drop-shadow(0 0 6px var(--tf-secondary))", animationDelay: "2s" }} />
                <circle cx="93" cy="258" r="4" className="animate-tf-recess" style={{ filter: "drop-shadow(0 0 6px var(--tf-secondary))", animationDelay: "4s" }} />
              </g>
            </svg>

            <MetaChip left="50%" top="13.5%" delay="0s" label="name" icon={
              <><polyline points="4 7 4 4 20 4 20 7" /><line x1="9" y1="20" x2="15" y2="20" /><line x1="12" y1="4" x2="12" y2="20" /></>
            } />
            <MetaChip left="84%" top="74%" delay="2s" label="symbol" icon={
              <><line x1="4" y1="9" x2="20" y2="9" /><line x1="4" y1="15" x2="20" y2="15" /><line x1="10" y1="3" x2="8" y2="21" /><line x1="16" y1="3" x2="14" y2="21" /></>
            } />
            <MetaChip left="16%" top="74%" delay="4s" label="image" icon={
              <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" /></>
            } />
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-1.5 flex flex-wrap justify-center gap-3.5">
          <button
            onClick={() => scrollToGenerator("token")}
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-[10px] bg-gradient-to-br from-tf-accent-hi via-tf-accent to-tf-accent-lo px-7 py-[15px] text-[16px] font-bold text-tf-on glow-accent"
          >
            <span className="tf-btn-shine" />
            <svg width="18" height="18" viewBox="0 0 24 24" className="relative fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
            </svg>
            <span className="relative">Mint your token</span>
          </button>
          <button
            onClick={() => scrollToGenerator("faucet")}
            className="inline-flex items-center gap-2.5 rounded-[10px] border-[1.5px] border-tf-warn/50 bg-transparent px-6 py-[15px] text-[16px] font-semibold text-tf-warn transition-colors hover:border-tf-warn hover:bg-tf-warn/10"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
            </svg>
            Get test SOL
          </button>
        </Reveal>
      </div>
    </header>
  )
}

const MetaChip = ({ left, top, delay, label, icon }: { left: string; top: string; delay: string; label: string; icon: ReactNode }) => (
  <div
    className="pointer-events-none absolute z-[4] animate-tf-engrave"
    style={{ left, top, transform: "translate(-50%,-50%)", animationDelay: delay }}
  >
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-tf-secondary bg-[rgba(10,3,17,.9)] px-2.5 py-[5px] font-mono text-[11px] text-tf-secondary-hi glow-secondary">
      <svg width="12" height="12" viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        {icon}
      </svg>
      {label}
    </span>
  </div>
)
