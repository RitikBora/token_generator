'use client'

import { useSetRecoilState } from "recoil"
import { ActiveTabAtom } from "@/recoil/Atoms"
import { Hero } from "./Hero"
import { HowItWorks } from "./HowItWorks"
import { Features } from "./Features"
import { MintModule } from "./MintModule"
import { FaucetStrip } from "./FaucetStrip"
import { Footer } from "./Footer"

export const HomePage = () => {
  const setActiveTab = useSetRecoilState(ActiveTabAtom)

  const scrollToGenerator = (activeTab: string) => {
    setActiveTab(activeTab)
    document.getElementById("mint")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div>
      <div id="top" />
      <Hero scrollToGenerator={scrollToGenerator} />
      <HowItWorks />
      <Features />
      <MintModule />
      <FaucetStrip />
      <Footer />
    </div>
  )
}
