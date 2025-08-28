'use client'

import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { useEffect, useState } from 'react'

export default function Balance() {
  const { connection } = useConnection()
  const { publicKey } = useWallet()
  const [balance, setBalance] = useState<number | null>(null)

  useEffect(() => {
    if (!publicKey) return
    connection.getBalance(publicKey).then(lamports => setBalance(lamports / 1e9))
  }, [publicKey, connection])

  if (!publicKey) return <p>Подключите кошелёк</p>
  return <p>Баланс: {balance ?? 'Загрузка...'} SOL</p>
}
