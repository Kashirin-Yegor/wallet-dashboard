import './globals.css'
import type { ReactNode } from 'react'
import ClientProviders from '../components/ClientProviders'

export const metadata = {
  title: 'Solana Wallet Dashboard',
  description: 'Demo Web3 App на Next.js 15 + Solana',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  )
}
