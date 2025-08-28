'use client'

import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { useEffect, useState } from 'react'

export default function TxList() {
  const { connection } = useConnection()
  const { publicKey } = useWallet()
  const [txs, setTxs] = useState<string[]>([])

  useEffect(() => {
    if (!publicKey) return
    ;(async () => {
      try {
        const sigs = await connection.getSignaturesForAddress(publicKey, { limit: 5 })
        setTxs(sigs.map(s => s.signature))
      } catch (e) {
        console.error(e)
      }
    })()
  }, [publicKey, connection])

  if (!publicKey) return <p>Подключите кошелёк</p>
  if (!txs.length) return <p>Нет транзакций</p>
  return (
    <ul>
      {txs.map(sig => (
        <li key={sig}>
          <a href={`https://explorer.solana.com/tx/${sig}?cluster=devnet`} target="_blank" rel="noreferrer">
            {sig.slice(0, 30)}...
          </a>
        </li>
      ))}
    </ul>
  )
}
