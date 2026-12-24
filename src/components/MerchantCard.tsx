// src/components/MerchantCard.tsx
import type { Merchant, MerchantTier } from '../types/merchant'
import { formatMinOrder } from '../utils/merchantFormat'
import StatusBadge from './StatusBadge'

interface MerchantCardProps {
  merchant: Merchant
  onDelete: (id: number) => void
}

const tierBadge: Record<MerchantTier, { label: string; variant: 'success' | 'warning' | 'neutral' }> = {
  verified: { label: 'Verified', variant: 'success' },
  unggulan: { label: 'Unggulan', variant: 'warning' },
  reguler: { label: 'Reguler', variant: 'neutral' },
}

function MerchantCard({ merchant, onDelete }: MerchantCardProps) {
  const tier = tierBadge[merchant.tier]

  return (
    <article className={merchant.is_open ? 'merchant-card' : 'merchant-card merchant-closed'}>
      <StatusBadge
        label={merchant.is_open ? 'Buka' : 'Tutup'}
        variant={merchant.is_open ? 'success' : 'danger'}
      />
      <StatusBadge label={tier.label} variant={tier.variant} />

      <h3>{merchant.name}</h3>
      <p>{merchant.city}</p>
      <p>⭐ {merchant.rating.toFixed(1)}</p>
      <p>{formatMinOrder(merchant.min_order)}</p>

      {merchant.promo_text && <div className="promo-box">{merchant.promo_text}</div>}

      <button type="button" onClick={() => onDelete(merchant.id)}>
        Hapus
      </button>
    </article>
  )
}

export default MerchantCard