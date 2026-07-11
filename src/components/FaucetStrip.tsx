'use client'

import { useSetRecoilState } from "recoil"
import { ActiveTabAtom } from "@/recoil/Atoms"
import { Reveal } from "./Reveal"

export const FaucetStrip = () => {
  const setActiveTab = useSetRecoilState(ActiveTabAtom)

  const onShortcut = () => {
    setActiveTab("faucet")
    document.getElementById("mint")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="faucet" className="mx-auto max-w-[1160px] px-4 pb-[clamp(48px,7vw,84px)] sm:px-6">
      <Reveal className="flex flex-wrap items-center gap-[18px] rounded-[18px] border border-tf-warn/30 bg-gradient-to-r from-tf-warn/[0.08] to-tf-surface/40 p-[clamp(20px,3vw,30px)]">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-tf-warn/40 bg-tf-warn/[0.14] text-tf-warn glow-warn">
          <svg width="26" height="26" viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
          </svg>
        </span>
        <div className="min-w-[220px] flex-1">
          <div className="text-xl font-bold tracking-tight">Need gas? Grab test SOL.</div>
          <div className="mt-1 text-[14.5px] text-tf-muted">One click, straight to your wallet — no separate faucet site, no waiting.</div>
        </div>
        <button
          onClick={onShortcut}
          className="inline-flex shrink-0 items-center gap-2.5 rounded-[11px] bg-gradient-to-br from-tf-warn to-tf-warn-lo px-6 py-3.5 text-[15px] font-bold text-tf-on glow-warn"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
          </svg>
          Request SOL
        </button>
      </Reveal>
    </section>
  )
}
