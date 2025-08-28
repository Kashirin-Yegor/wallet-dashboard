'use client'

import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { Transaction, SystemProgram, PublicKey } from '@solana/web3.js'
import { Button, Input } from 'antd'
import { useState } from 'react'

export default function SendSOL() {
  const { connection } = useConnection()
  const { publicKey, sendTransaction } = useWallet()
  const [to, setTo] = useState('')
  const [status, setStatus] = useState('')

  const handleSend = async () => {
    if (!publicKey) return
    try {
      const tx = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: publicKey,
          toPubkey: new PublicKey(to),
          lamports: 0.001 * 1e9,
        })
      )
      const sig = await sendTransaction(tx, connection)
      setStatus(`Успешно отправлено. Tx: ${sig}`)
    } catch (e) {
      setStatus(`Ошибка: ${e}`)
    }
  }

  if (!publicKey) return <p>Подключите кошелёк</p>
  return (
    <div>
      <Input placeholder="Адрес получателя" value={to} onChange={e => setTo(e.target.value)} />
      <Button onClick={handleSend} style={{ marginTop: 10 }}>Отправить 0.001 SOL</Button>
      <p>{status}</p>
    </div>
  )
}
