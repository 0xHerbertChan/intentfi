import { useState } from 'react'
import { useSendTransaction, useWaitForTransactionReceipt } from 'wagmi'
import { formatEther } from 'viem'
import type { Address } from 'viem'
import type { Activity } from '../App'

type ExtendedProps = {
  activity: Activity
  onConfirm: (id: string, txHash: string, finalStatus: 'confirmed' | 'failed') => void
  onCancel: (id: string) => void
}

export default function ConfirmTxCard({ activity, onConfirm, onCancel }: ExtendedProps) {
  const { sendTransactionAsync, isPending } = useSendTransaction()
  const [submittedHash, setSubmittedHash] = useState<`0x${string}` | undefined>()
  const tx = activity.tx!

  const { isSuccess, isError } = useWaitForTransactionReceipt({
    hash: submittedHash,
    query: { enabled: !!submittedHash },
  })

  // When receipt arrives, notify parent
  if (submittedHash && isSuccess) onConfirm(activity.id, submittedHash, 'confirmed')
  if (submittedHash && isError) onConfirm(activity.id, submittedHash, 'failed')

  const truncate = (addr: string) =>
    addr.length > 12 ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : addr

  const mntValue = tx.value === '0' ? '0' : formatEther(BigInt(tx.value))

  const handleConfirm = async () => {
    try {
      const hash = await sendTransactionAsync({
        to: tx.to as Address,
        value: BigInt(tx.value),
        data: tx.data as `0x${string}` | undefined,
        chainId: tx.chainId,
      })
      setSubmittedHash(hash)
      onConfirm(activity.id, hash, 'confirmed')
    } catch {
      onCancel(activity.id)
    }
  }

  return (
    <div className="confirm-card">
      <div className="confirm-card-details">
        <div className="confirm-row">
          <span className="confirm-label">To</span>
          <span className="confirm-value">{truncate(tx.to)}</span>
        </div>
        {mntValue !== '0' && (
          <div className="confirm-row">
            <span className="confirm-label">Amount</span>
            <span className="confirm-value">{mntValue} MNT</span>
          </div>
        )}
        {tx.data && (
          <div className="confirm-row">
            <span className="confirm-label">Action</span>
            <span className="confirm-value">{activity.intent.action === 'swap' ? 'Token Swap' : 'Contract Call'}</span>
          </div>
        )}
        <div className="confirm-row">
          <span className="confirm-label">Network</span>
          <span className="confirm-value">Mantle Sepolia</span>
        </div>
      </div>
      <div className="confirm-card-actions">
        <button className="btn-confirm" onClick={handleConfirm} disabled={isPending}>
          {isPending ? 'Waiting...' : 'Confirm & Sign'}
        </button>
        <button className="btn-cancel" onClick={() => onCancel(activity.id)} disabled={isPending}>
          Cancel
        </button>
      </div>
    </div>
  )
}
