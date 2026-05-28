import { useState, KeyboardEvent } from 'react'

type Props = {
  onSubmit: (message: string) => void
  loading: boolean
  disabled: boolean
}

const EXAMPLES = [
  'Check my MNT balance',
  'Send 1 MNT to 0xDA35ea1514Dbb871E3f4dc1807810994E147C2af',
  'Swap 10 USDT to MNT',
]

export default function IntentInput({ onSubmit, loading, disabled }: Props) {
  const [value, setValue] = useState('')

  const handleSubmit = () => {
    if (!value.trim() || loading || disabled) return
    onSubmit(value.trim())
    setValue('')
  }

  const handleKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="intent-input-wrapper">
      <div className="intent-input-box">
        <textarea
          className="intent-textarea"
          placeholder="What would you like to do? e.g. Send 1 MNT to 0x..."
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKey}
          disabled={disabled || loading}
          rows={2}
        />
        <button
          className="intent-submit-btn"
          onClick={handleSubmit}
          disabled={disabled || loading || !value.trim()}
        >
          {loading ? '⏳' : '→'}
        </button>
      </div>
      {loading && (
        <div className="intent-skeleton">
          <div className="skeleton" style={{ height: '14px', width: '60%' }} />
          <div className="skeleton" style={{ height: '14px', width: '80%' }} />
          <div className="skeleton" style={{ height: '14px', width: '45%' }} />
        </div>
      )}
      <div className="intent-examples">
        {EXAMPLES.map(ex => (
          <button
            key={ex}
            className="example-chip"
            onClick={() => setValue(ex)}
            disabled={disabled}
          >
            {ex}
          </button>
        ))}
      </div>
    </div>
  )
}
