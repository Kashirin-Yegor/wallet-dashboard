'use client'

import { Card } from 'antd'
import dynamic from 'next/dynamic'

const WalletConnect = dynamic(() => import('../components/WalletConnect'), { ssr: false })
const Balance = dynamic(() => import('../components/Balance'), { ssr: false })
const SendSOL = dynamic(() => import('../components/SendSOL'), { ssr: false })
const TxList = dynamic(() => import('../components/TxList'), { ssr: false })

export default function Page() {
  return (
    <div style={{ display: 'grid', gap: 20, padding: 40 }}>
      <Card title="Подключение кошелька"><WalletConnect /></Card>
      <Card title="Баланс SOL"><Balance /></Card>
      <Card title="Отправка SOL"><SendSOL /></Card>
      <Card title="Последние транзакции"><TxList /></Card>
    </div>
  )
}
