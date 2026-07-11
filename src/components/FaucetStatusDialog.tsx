'use client'

import { useRecoilState, useRecoilValue } from "recoil"
import { AirdropStatusAtom, IsRequestingAirdropAtom, LastAirdropAmountAtom, StatusErrorMessageAtom } from "@/recoil/Atoms"
import { Dialog, DialogContent } from "./ui/dialog"

export const FaucetStatusDialog = () => {
  const [isRequestingAirdrop, setIsRequestingAirdrop] = useRecoilState(IsRequestingAirdropAtom)
  const [airdropStatus, setAirdropStatus] = useRecoilState(AirdropStatusAtom)
  const lastAmount = useRecoilValue(LastAirdropAmountAtom)
  const errorMessage = useRecoilValue(StatusErrorMessageAtom)

  const close = () => {
    setIsRequestingAirdrop(false)
    setAirdropStatus("idle")
  }

  return (
    <Dialog open={isRequestingAirdrop} onOpenChange={close}>
      <DialogContent className="max-w-[400px] rounded-[18px] border border-tf-border-strong bg-tf-surface p-[30px_26px] text-center text-tf-text shadow-[0_12px_40px_rgba(0,0,0,.6),var(--glow-warn)]">
        {airdropStatus === "loading" && (
          <div>
            <div className="mx-auto mb-5 h-[58px] w-[58px] animate-tf-spin-slow rounded-full border-[3px] border-tf-surface-3 border-t-tf-warn" style={{ animationDuration: ".8s" }} />
            <div className="text-[19px] font-bold">Requesting SOL…</div>
            <div className="mt-2 text-sm text-tf-muted">Confirming on Solana Devnet.</div>
          </div>
        )}

        {airdropStatus === "success" && (
          <div>
            <div className="mx-auto mb-[18px] grid h-[58px] w-[58px] place-items-center rounded-full bg-tf-secondary/10 text-tf-secondary glow-secondary">
              <svg width="30" height="30" viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <div className="text-[21px] font-bold">+{lastAmount || "SOL"} SOL airdropped</div>
            <div className="mt-2 text-[14.5px] text-tf-muted">Test SOL landed in your Devnet wallet. Ready to cover mint fees.</div>
            <button
              onClick={close}
              className="mt-5 w-full rounded-[10px] bg-tf-warn py-3.5 text-[15px] font-bold text-tf-on glow-warn"
            >
              Nice
            </button>
          </div>
        )}

        {airdropStatus === "error" && (
          <div>
            <div className="mx-auto mb-[18px] grid h-[58px] w-[58px] place-items-center rounded-full bg-tf-danger/10 text-tf-danger" style={{ boxShadow: "0 0 0 1px rgba(255,77,109,.4),0 0 22px rgba(255,77,109,.35)" }}>
              <svg width="30" height="30" viewBox="0 0 24 24" className="fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" />
              </svg>
            </div>
            <div className="text-[21px] font-bold">Request failed</div>
            <div className="mt-2 text-[14.5px] text-tf-muted">{errorMessage || "There was an error processing your airdrop request. Please try again."}</div>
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
