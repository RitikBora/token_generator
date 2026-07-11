'use client'

import { useWallet } from "@solana/wallet-adapter-react"
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui"
import { useSetRecoilState } from "recoil"
import { ActiveTabAtom } from "@/recoil/Atoms"
import { Logo } from "./Logo"

export const NavBar = () => {
  const { connected } = useWallet()
  const setActiveTab = useSetRecoilState(ActiveTabAtom)

  const goToMint = () => {
    setActiveTab("token")
    document.getElementById("mint")?.scrollIntoView({ behavior: "smooth" })
  }

  const goToFaucet = () => {
    setActiveTab("faucet")
    document.getElementById("mint")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav className="sticky top-0 z-[60] border-b border-tf-border bg-tf-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 text-tf-text">
          <Logo />
          <span className="text-[19px] font-bold tracking-tight">TokenForge</span>
        </a>

        <div className="hidden items-center gap-7 text-[14.5px] text-tf-muted md:flex">
          <a href="#how" className="text-tf-muted transition-colors hover:text-tf-accent-hi">How it works</a>
          <a href="#features" className="text-tf-muted transition-colors hover:text-tf-accent-hi">Features</a>
          <button type="button" onClick={goToMint} className="text-tf-muted transition-colors hover:text-tf-accent-hi">Mint</button>
          <button type="button" onClick={goToFaucet} className="text-tf-muted transition-colors hover:text-tf-accent-hi">Faucet</button>
        </div>

        <div className={connected ? "wallet-connected" : undefined}>
          <WalletMultiButton />
        </div>
      </div>
    </nav>
  )
}
