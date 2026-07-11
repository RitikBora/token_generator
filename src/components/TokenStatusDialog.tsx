'use client'

import { useRecoilState, useRecoilValue } from "recoil"
import { IsGeneratingTokenAtom, StatusErrorMessageAtom, TokenGenerationStatusAtom, TokenMintAddressAtom } from "@/recoil/Atoms"
import { Dialog, DialogContent } from "./ui/dialog"

export const TokenStatusDialog = () => {
  const [isGeneratingToken, setIsGeneratingToken] = useRecoilState(IsGeneratingTokenAtom)
  const [tokenGenerationStatus, setTokenGenerationStatus] = useRecoilState(TokenGenerationStatusAtom)
  const mintAddress = useRecoilValue(TokenMintAddressAtom)
  const errorMessage = useRecoilValue(StatusErrorMessageAtom)

  const close = () => {
    setIsGeneratingToken(false)
    setTokenGenerationStatus("idle")
  }

  return (
    <Dialog open={isGeneratingToken} onOpenChange={close}>
      <DialogContent className="max-w-[400px] rounded-[18px] border border-tf-border-strong bg-tf-surface p-[30px_26px] text-center text-tf-text shadow-[0_12px_40px_rgba(0,0,0,.6),var(--glow-accent)]">
        {tokenGenerationStatus === "loading" && (
          <div>
            <div className="mx-auto mb-5 h-[58px] w-[58px] animate-tf-spin-slow rounded-full border-[3px] border-tf-surface-3 border-t-tf-accent" style={{ animationDuration: ".8s" }} />
            <div className="text-[19px] font-bold">Forging your token…</div>
            <div className="mt-2 text-sm text-tf-muted">Confirming on Solana Devnet.</div>
          </div>
        )}

        {tokenGenerationStatus === "success" && (
          <div>
            <div className="mx-auto mb-[18px] grid h-[58px] w-[58px] place-items-center rounded-full bg-tf-secondary/10 text-tf-secondary glow-secondary">
              <svg width="30" height="30" viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <div className="text-[21px] font-bold">Token minted</div>
            <div className="mt-2 text-[14.5px] text-tf-muted">Your token is live on Solana Devnet.</div>
            {mintAddress && (
              <div className="mt-[18px] break-all rounded-[10px] border border-tf-border bg-tf-surface-2 p-3.5 text-left font-mono text-xs text-tf-muted">
                <div className="mb-1 text-[11px] text-tf-dim">MINT ADDRESS</div>
                {mintAddress}
              </div>
            )}
            <button
              onClick={close}
              className="mt-3.5 w-full rounded-[10px] bg-tf-accent py-3.5 text-[15px] font-bold text-tf-on glow-accent"
            >
              Done
            </button>
          </div>
        )}

        {tokenGenerationStatus === "error" && (
          <div>
            <div className="mx-auto mb-[18px] grid h-[58px] w-[58px] place-items-center rounded-full bg-tf-danger/10 text-tf-danger" style={{ boxShadow: "0 0 0 1px rgba(255,77,109,.4),0 0 22px rgba(255,77,109,.35)" }}>
              <svg width="30" height="30" viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" />
              </svg>
            </div>
            <div className="text-[21px] font-bold">Missing details</div>
            <div className="mt-2 text-[14.5px] text-tf-muted">{errorMessage || "There was an error creating your token. Please try again."}</div>
            <button
              onClick={close}
              className="mt-5 w-full rounded-[10px] border border-tf-border-strong bg-tf-surface-2 py-3.5 text-[15px] font-bold text-tf-text"
            >
              Got it
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
