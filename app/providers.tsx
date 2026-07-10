'use client'

import dynamic from 'next/dynamic'
import { ReactNode } from 'react'
import { RecoilRoot } from 'recoil'
import 'react-toastify/dist/ReactToastify.css'

const WalletContextProvider = dynamic(
  () => import('./wallet-context-provider').then((mod) => mod.WalletContextProvider),
  { ssr: false }
)

export function Providers({ children }: { children: ReactNode }) {
  return (
    <RecoilRoot>
      <WalletContextProvider>{children}</WalletContextProvider>
    </RecoilRoot>
  )
}
