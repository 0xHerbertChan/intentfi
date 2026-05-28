import type { Activity } from '../App'
import ConfirmTxCard from './ConfirmTxCard'

const ACTION_ICON: Record<string, string> = {
  transfer: '↗',
  swap: '⇄',
  stake: '🔒',
  balance: '💰',
  unknown: '?',
}


type Props = {
  activities: Activity[]
  onTxConfirmed: (id: string, txHash: string, finalStatus: 'confirmed' | 'failed') => void
  onTxCancelled: (id: string) => void
}

export default function ActivityFeed({ activities, onTxConfirmed, onTxCancelled }: Props) {
  if (activities.length === 0) return null

  return (
    <div className="activity-feed">
      <h2 className="feed-title">Activity</h2>
      {activities.map(a => (
        <div key={a.id} className="activity-card">
          <div className="activity-header">
            <span className="action-icon">{ACTION_ICON[a.intent?.action] ?? '?'}</span>
            <span className="activity-input">"{a.input}"</span>
            <span className={`status-badge status-${a.status}`}>
              {a.status === 'pending' && <span className="spinner" />}
              {a.status}
            </span>
          </div>
          <p className="activity-summary">{a.intent?.summary}</p>

          {a.status === 'ready_to_sign' && a.tx && (
            <ConfirmTxCard
              activity={a}
              onConfirm={onTxConfirmed}
              onCancel={onTxCancelled}
            />
          )}

          {a.status === 'pending' && (
            <p className="pending-label">Transaction pending...</p>
          )}

          {a.txHash && (
            <a
              className="tx-link"
              href={`https://explorer.sepolia.mantle.xyz/tx/${a.txHash}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {a.txHash.slice(0, 10)}...{a.txHash.slice(-8)}
            </a>
          )}

          {a.data && (
            <div className="activity-data">
              {Object.entries(a.data).map(([k, v]) => (
                <span key={k} className="data-chip">
                  {k}: <strong>{String(v)}</strong>
                </span>
              ))}
            </div>
          )}
          <span className="activity-time">
            {a.timestamp.toLocaleTimeString()}
          </span>
        </div>
      ))}
    </div>
  )
}
