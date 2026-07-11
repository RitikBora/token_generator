import { FaucetStatusDialog } from '@/components/FaucetStatusDialog'
import { HomePage } from '@/components/Homepage'
import { NavBar } from '@/components/Navbar'
import { TokenStatusDialog } from '@/components/TokenStatusDialog'

export default function Page() {
  return (
    <div className="min-h-screen w-full">
      <NavBar />
      <HomePage />
      <TokenStatusDialog />
      <FaucetStatusDialog />
    </div>
  )
}
