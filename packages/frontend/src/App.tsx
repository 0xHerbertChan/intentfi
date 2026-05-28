import { useState } from 'react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount } from 'wagmi'
import IntentInput from './components/IntentInput'
import ActivityFeed from './components/ActivityFeed'
import './App.css'

export type Activity = {
  id: string
  input: string
  intent: {
    action: string
    summary: string
    fromToken?: string | null
    toToken?: string | null
    amount?: number | null
    toAddress?: string | null
  }
  status: string
  data?: Record<string, unknown>
  timestamp: Date
}

export default function App() {
  const { address, isConnected } = useAccount()
  const [activities, setActivities] = useState<Activity[]>([])
  const [loading, setLoading] = useState(false)

  const handleIntent = async (message: string) => {
    setLoading(true)
    try {
      const res = await fetch('http://localhost:3001/api/intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, walletAddress: address }),
      })
      const data = await res.json()
      setActivities(prev => [{
        id: Date.now().toString(),
        input: message,
        intent: data.intent,
        status: data.status,
        data: data.data,
        timestamp: new Date(),
      }, ...prev])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">IntentFi</span>
        </div>
        <ConnectButton />
      </header>

      <main className="app-main">
        <div className="hero">
          <h1>Control your wallet with natural language</h1>
          <p>Powered by AI on Mantle Network</p>
        </div>

        <IntentInput onSubmit={handleIntent} loading={loading} disabled={!isConnected} />

        {!isConnected && (
          <p className="connect-hint">Connect your wallet to get started</p>
        )}

        <ActivityFeed activities={activities} />
      </main>
    </div>
  )
}
