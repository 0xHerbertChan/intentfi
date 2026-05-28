import type { Activity } from '../App'

const ACTION_ICON: Record<string, string> = {
  transfer: '↗',
  swap: '⇄',
  stake: '🔒',
  balance: '💰',
  unknown: '?',
}

const STATUS_COLOR: Record<string, string> = {
  success: '#22c55e',
  parsed: '#3b82f6',
  ready_to_sign: '#f59e0b',
  unsupported: '#6b7280',
  error: '#ef4444',
}

type Props = { activities: Activity[] }

export default function ActivityFeed({ activities }: Props) {
  if (activities.length === 0) return null

  return (
    <div className="activity-feed">
      <h2 className="feed-title">Activity</h2>
      {activities.map(a => (
        <div key={a.id} className="activity-card">
          <div className="activity-header">
            <span className="action-icon">{ACTION_ICON[a.intent?.action] ?? '?'}</span>
            <span className="activity-input">"{a.input}"</span>
            <span
              className="activity-status"
              style={{ color: STATUS_COLOR[a.status] ?? '#6b7280' }}
            >
              {a.status}
            </span>
          </div>
          <p className="activity-summary">{a.intent?.summary}</p>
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
