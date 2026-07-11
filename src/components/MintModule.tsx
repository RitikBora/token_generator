'use client'

import { useState, type ReactNode } from "react"
import { motion } from "framer-motion"
import { useWallet } from "@solana/wallet-adapter-react"
import { useWalletModal } from "@solana/wallet-adapter-react-ui"
import { useRecoilState, useSetRecoilState } from "recoil"
import {
  ActiveTabAtom,
  AirdropStatusAtom,
  IsGeneratingTokenAtom,
  IsRequestingAirdropAtom,
  LastAirdropAmountAtom,
  StatusErrorMessageAtom,
  TokenGenerationStatusAtom,
  TokenMintAddressAtom,
} from "@/recoil/Atoms"
import { createToken } from "@/utils/tokenUtils"
import { submitAirdropRequest } from "@/utils/faucetUtils"
import { Reveal } from "./Reveal"

const SWATCHES = [
  { label: "Spark", color: "#FF3EA5", glyph: "✦" },
  { label: "Mint", color: "#00F0C0", glyph: "◈" },
  { label: "Bolt", color: "#FFE14D", glyph: "⚡" },
  { label: "Orbit", color: "#8B6FE0", glyph: "◎" },
  { label: "Flame", color: "#FF7A59", glyph: "❉" },
  { label: "Star", color: "#4CFFDA", glyph: "★" },
]

const AMOUNTS = ["1", "2", "5"]

const swatchImageDataUri = (color: string, glyph: string) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='${color}'/><text x='50' y='68' font-size='52' text-anchor='middle' font-family='sans-serif' fill='white'>${glyph}</text></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const inputClass =
  "w-full rounded-[9px] border border-tf-border-strong bg-tf-surface-2 px-3.5 py-3 text-[15px] text-tf-text placeholder:text-tf-dim transition-shadow focus:border-tf-accent focus:shadow-[0_0_16px_rgba(255,62,165,.35)] focus:outline-none"

export const MintModule = () => {
  const { publicKey, sendTransaction, signTransaction, connected } = useWallet()
  const { setVisible } = useWalletModal()

  const [activeTab, setActiveTab] = useRecoilState(ActiveTabAtom)
  const setIsGeneratingToken = useSetRecoilState(IsGeneratingTokenAtom)
  const setTokenGenerationStatus = useSetRecoilState(TokenGenerationStatusAtom)
  const setTokenMintAddress = useSetRecoilState(TokenMintAddressAtom)
  const setIsRequestingAirdrop = useSetRecoilState(IsRequestingAirdropAtom)
  const setAirdropStatus = useSetRecoilState(AirdropStatusAtom)
  const setLastAirdropAmount = useSetRecoilState(LastAirdropAmountAtom)
  const setStatusError = useSetRecoilState(StatusErrorMessageAtom)

  const [name, setName] = useState("")
  const [symbol, setSymbol] = useState("")
  const [supply, setSupply] = useState("1000000")
  const [decimals, setDecimals] = useState("9")
  const [swatchIndex, setSwatchIndex] = useState(-1)

  const [faucetAddr, setFaucetAddr] = useState("")
  const [faucetAmount, setFaucetAmount] = useState("2")

  const isTokenTab = activeTab === "token"

  const onMintClick = async () => {
    if (!connected) {
      setVisible(true)
      return
    }
    if (!name.trim() || !symbol.trim()) {
      setStatusError("Add a token name and symbol before you forge.")
      setTokenGenerationStatus("error")
      setIsGeneratingToken(true)
      return
    }
    setIsGeneratingToken(true)
    setTokenGenerationStatus("loading")

    const swatch = swatchIndex >= 0 ? SWATCHES[swatchIndex] : SWATCHES[0]
    const tokenImageUrl = swatchImageDataUri(swatch.color, swatch.glyph)

    const { success, mintAddress } = await createToken({
      tokenName: name,
      tokenSymbol: symbol,
      tokenImageUrl,
      tokenInitialSupply: supply,
      tokenDecimals: decimals,
      publicKey,
      sendTransaction,
      signTransaction,
    })

    if (success) {
      setTokenMintAddress(mintAddress ?? "")
      setTokenGenerationStatus("success")
    } else {
      setStatusError("The transaction couldn't be confirmed. Please try again.")
      setTokenGenerationStatus("error")
    }
  }

  const runFaucet = async (amount: string) => {
    const address = faucetAddr.trim() || publicKey?.toBase58() || ""
    if (!address) {
      setStatusError("Enter a recipient wallet address first.")
      setAirdropStatus("error")
      setIsRequestingAirdrop(true)
      return
    }
    setIsRequestingAirdrop(true)
    setAirdropStatus("loading")

    const { success } = await submitAirdropRequest("DEVNET", amount, address)
    if (success) {
      setLastAirdropAmount(amount)
      setAirdropStatus("success")
    } else {
      setStatusError("There was an error processing your airdrop request.")
      setAirdropStatus("error")
    }
  }

  const previewName = name.trim() || "Your Token"
  const previewSymbol = (symbol.trim() || "TICKER").toUpperCase()
  const previewSupply = supply ? Number(supply).toLocaleString("en-US") : "0"
  const activeSwatch = swatchIndex >= 0 ? SWATCHES[swatchIndex] : null
  const previewGlyph = activeSwatch ? activeSwatch.glyph : symbol.trim() ? symbol.trim()[0].toUpperCase() : "✦"
  const previewColor = activeSwatch ? "#1A1626" : "#fff"

  return (
    <section id="mint" className="mx-auto max-w-[1160px] px-4 py-[clamp(20px,4vw,40px)] pb-[clamp(48px,7vw,84px)] sm:px-6">
      <Reveal className="mb-[clamp(28px,4vw,44px)] text-center">
        <div className="font-mono text-[12.5px] uppercase tracking-[0.14em] text-tf-accent">Live mint</div>
        <h2 className="mt-3 text-[clamp(26px,4vw,38px)] font-bold tracking-tight">Describe it, watch it forge</h2>
      </Reveal>

      <div className="flex flex-col items-stretch gap-5 lg:flex-row">
        {/* form panel */}
        <Reveal className="min-w-0 flex-[1.25] rounded-[18px] border border-tf-border bg-tf-surface p-[clamp(18px,3vw,28px)] shadow-panel">
          <div className="mb-[22px] flex gap-1.5 rounded-xl bg-tf-surface-2 p-1.5">
            <TabButton active={isTokenTab} tone="accent" onClick={() => setActiveTab("token")}>
              <CoinIcon /> Create token
            </TabButton>
            <TabButton active={!isTokenTab} tone="warn" onClick={() => setActiveTab("faucet")}>
              <DropletIcon /> Faucet
            </TabButton>
          </div>

          <div className="grid">
            <motion.div
              animate={{ opacity: isTokenTab ? 1 : 0, x: isTokenTab ? 0 : -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ gridArea: "1 / 1" }}
              aria-hidden={!isTokenTab}
              className={`flex flex-col gap-4 ${isTokenTab ? "" : "pointer-events-none"}`}
            >
              <div className="flex flex-wrap gap-4">
                <Field label="Token name" className="min-w-[150px] flex-1">
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Forge Coin" className={inputClass} />
                </Field>
                <Field label="Symbol" className="min-w-[150px] flex-1">
                  <input
                    value={symbol}
                    onChange={(e) => setSymbol(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8))}
                    placeholder="FORGE"
                    maxLength={8}
                    className={`${inputClass} font-mono uppercase`}
                  />
                </Field>
              </div>

              <div>
                <span className="mb-2 block text-[13px] font-semibold text-tf-muted">Token image</span>
                <div className="flex flex-wrap gap-2.5">
                  {SWATCHES.map((w, i) => {
                    const active = swatchIndex === i
                    return (
                      <button
                        key={w.label}
                        type="button"
                        title={w.label}
                        onClick={() => setSwatchIndex(i)}
                        className="grid h-[46px] w-[46px] place-items-center rounded-xl text-xl transition-all duration-150"
                        style={{
                          color: w.color,
                          background: active ? "rgba(255,255,255,.06)" : "var(--tf-surface-2)",
                          border: `1.5px solid ${active ? w.color : "var(--tf-border-strong)"}`,
                          boxShadow: active ? `0 0 16px ${w.color}55` : "none",
                        }}
                      >
                        {w.glyph}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Field label="Total supply" className="min-w-[150px] flex-1">
                  <input
                    value={supply}
                    onChange={(e) => setSupply(e.target.value.replace(/[^0-9]/g, ""))}
                    inputMode="numeric"
                    className={`${inputClass} font-mono`}
                  />
                </Field>
                <Field label="Decimals" className="min-w-[150px] flex-1">
                  <input
                    value={decimals}
                    onChange={(e) => setDecimals(e.target.value.replace(/[^0-9]/g, "").slice(0, 2))}
                    inputMode="numeric"
                    className={`${inputClass} font-mono`}
                  />
                </Field>
              </div>

              {connected ? (
                <button
                  onClick={onMintClick}
                  className="relative mt-1 w-full overflow-hidden rounded-[11px] bg-gradient-to-br from-tf-accent-hi via-tf-accent to-tf-accent-lo px-4 py-[15px] text-base font-bold text-tf-on glow-accent"
                >
                  <span className="tf-btn-shine" />
                  <span className="relative inline-flex items-center gap-2.5">
                    <SparkIcon /> Mint token
                  </span>
                </button>
              ) : (
                <button
                  onClick={() => setVisible(true)}
                  className="mt-1 w-full rounded-[11px] bg-tf-surface-3 px-4 py-[15px] text-base font-bold text-tf-text transition-colors hover:bg-tf-surface-3/80"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <WalletIcon /> Connect wallet to mint
                  </span>
                </button>
              )}
              <div className="text-center text-[12.5px] text-tf-dim">
                {connected ? "Signs one transaction on Solana Devnet." : "Wallet required to sign the mint transaction."}
              </div>
            </motion.div>
            <motion.div
              animate={{ opacity: isTokenTab ? 0 : 1, x: isTokenTab ? 8 : 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ gridArea: "1 / 1" }}
              aria-hidden={isTokenTab}
              className={`flex flex-col gap-4 ${isTokenTab ? "pointer-events-none" : ""}`}
            >
              <div className="flex items-center gap-3 rounded-xl border border-tf-warn/30 bg-tf-warn/[0.08] p-3.5">
                <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-tf-warn/[0.14] text-tf-warn">
                  <DropletIcon size={20} />
                </span>
                <div className="text-[13.5px] leading-snug text-tf-muted">
                  Free Devnet SOL to cover mint fees. Non-production tokens for testing only.
                </div>
              </div>
              <Field label="Recipient address">
                <input
                  value={faucetAddr}
                  onChange={(e) => setFaucetAddr(e.target.value)}
                  placeholder={publicKey ? publicKey.toBase58() : "Paste a Devnet wallet address"}
                  className={`${inputClass} font-mono text-sm focus:border-tf-warn focus:shadow-[0_0_16px_rgba(255,225,77,.3)]`}
                />
              </Field>
              <div>
                <span className="mb-2 block text-[13px] font-semibold text-tf-muted">Amount</span>
                <div className="flex gap-2.5">
                  {AMOUNTS.map((v) => {
                    const active = faucetAmount === v
                    return (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setFaucetAmount(v)}
                        className="flex-1 rounded-[9px] py-3 font-mono text-sm font-bold transition-all"
                        style={{
                          background: active ? "rgba(255,225,77,.14)" : "var(--tf-surface-2)",
                          border: `1.5px solid ${active ? "var(--tf-warn)" : "var(--tf-border-strong)"}`,
                          color: active ? "var(--tf-warn)" : "var(--tf-muted)",
                        }}
                      >
                        {v} SOL
                      </button>
                    )
                  })}
                </div>
              </div>
              <button
                onClick={() => runFaucet(faucetAmount)}
                className="mt-1 w-full rounded-[11px] bg-gradient-to-br from-tf-warn to-tf-warn-lo px-4 py-[15px] text-base font-bold text-tf-on glow-warn"
              >
                <span className="inline-flex items-center gap-2.5">
                  <DropletIcon /> Request SOL
                </span>
              </button>
            </motion.div>
          </div>
        </Reveal>

        {/* live preview */}
        <Reveal delay={0.08} className="flex min-w-0 flex-[0.85] flex-col rounded-[18px] border border-tf-border bg-gradient-to-b from-tf-surface-2 to-tf-surface p-[clamp(18px,3vw,28px)] shadow-panel">
          <div className="flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.12em] text-tf-dim">
            <span className="h-[7px] w-[7px] animate-tf-blink rounded-full bg-tf-secondary" style={{ boxShadow: "0 0 8px var(--tf-secondary)" }} />
            Live preview
          </div>

          <div className="flex flex-1 flex-col items-center justify-center gap-[18px] py-[22px]">
            <div className="relative grid h-[150px] w-[150px] place-items-center">
              <div
                className="absolute h-[78%] w-[78%] rounded-full blur-[14px]"
                style={{ background: `radial-gradient(circle,${activeSwatch ? `${activeSwatch.color}66` : "rgba(255,62,165,.4)"},transparent 66%)` }}
              />
              <svg viewBox="0 0 200 200" className="relative h-full w-full" style={{ filter: "drop-shadow(0 10px 20px rgba(0,0,0,.5))" }}>
                <defs>
                  <linearGradient id="rimPreview" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#FFC4E6" />
                    <stop offset="0.5" stopColor="#E23990" />
                    <stop offset="1" stopColor="#6E1A50" />
                  </linearGradient>
                  <radialGradient id="facePreview" cx="0.42" cy="0.36" r="0.72">
                    <stop offset="0" stopColor="#FF9BD3" />
                    <stop offset="0.42" stopColor="#FF3EA5" />
                    <stop offset="0.74" stopColor="#B71D71" />
                    <stop offset="1" stopColor="#5B1743" />
                  </radialGradient>
                </defs>
                <polygon
                  points="100,10 143,21.5 178.5,56.5 190,100 178.5,143 143,178.5 100,190 57,178.5 21.5,143 10,100 21.5,56.5 57,21.5"
                  fill={activeSwatch ? activeSwatch.color : "url(#rimPreview)"}
                  style={activeSwatch ? { filter: "brightness(0.6)" } : undefined}
                />
                <circle cx="100" cy="100" r="70" style={{ fill: activeSwatch ? activeSwatch.color : "url(#facePreview)" }} />
                <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="1.5" />
                <circle cx="100" cy="100" r="60" fill="none" stroke="rgba(0,0,0,.25)" strokeWidth="1" />
                <text
                  x="100"
                  y="112"
                  textAnchor="middle"
                  style={{
                    fontFamily: activeSwatch ? "system-ui" : "var(--font-mono)",
                    fontSize: activeSwatch ? "54px" : "48px",
                    fontWeight: 700,
                    fill: previewColor,
                    filter: "drop-shadow(0 2px 6px rgba(0,0,0,.4))",
                  }}
                >
                  {previewGlyph}
                </text>
              </svg>
            </div>
            <div className="text-center">
              <div className="text-[22px] font-bold tracking-tight">{previewName}</div>
              <div className="mt-1 font-mono text-sm text-tf-accent-hi">{symbol.trim() ? previewSymbol : `$${previewSymbol}`}</div>
            </div>
            <div className="flex flex-wrap justify-center gap-2.5">
              <Pill>supply {previewSupply}</Pill>
              <Pill>decimals {decimals}</Pill>
              <Pill tone="secondary">Token-2022</Pill>
            </div>
          </div>
          <div className="border-t border-dashed border-tf-border pt-4 text-center text-[12.5px] text-tf-dim">
            Metadata embedded on-chain at mint
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const TabButton = ({
  active,
  tone,
  onClick,
  children,
}: {
  active: boolean
  tone: "accent" | "warn"
  onClick: () => void
  children: ReactNode
}) => (
  <button
    type="button"
    onClick={onClick}
    className="relative inline-flex flex-1 items-center justify-center gap-2 rounded-[9px] border-none px-2.5 py-[11px] text-sm font-semibold"
  >
    {active && (
      <motion.span
        layoutId="mint-tab-pill"
        transition={{ type: "spring", stiffness: 500, damping: 34 }}
        className={`absolute inset-0 rounded-[9px] ${tone === "accent" ? "bg-tf-accent glow-accent" : "bg-tf-warn glow-warn"}`}
      />
    )}
    <span className={`relative z-10 inline-flex items-center gap-2 transition-colors ${active ? "text-tf-on" : "text-tf-muted"}`}>
      {children}
    </span>
  </button>
)

const Field = ({ label, className, children }: { label: string; className?: string; children: ReactNode }) => (
  <label className={`block ${className ?? ""}`}>
    <span className="mb-1.5 block text-[13px] font-semibold text-tf-muted">{label}</span>
    {children}
  </label>
)

const Pill = ({ children, tone }: { children: ReactNode; tone?: "secondary" }) => (
  <span
    className={`whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-xs ${
      tone === "secondary" ? "border-tf-secondary/35 bg-tf-secondary/10 text-tf-secondary" : "border-tf-border-strong bg-tf-surface-3 text-tf-muted"
    }`}
  >
    {children}
  </span>
)

const CoinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="8" r="6" /><path d="M18.09 10.37A6 6 0 1 1 10.34 18" /><path d="M7 6h1v4" /><path d="m16.71 13.88.7.71-2.82 2.82" />
  </svg>
)
const DropletIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
  </svg>
)
const SparkIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
  </svg>
)
const WalletIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4" /><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" /><path d="M18 12a2 2 0 0 0 0 4h3v-4Z" />
  </svg>
)
