import type { Merchant } from '../types/merchant'
import MerchantCard from './MerchantCard'

interface MerchantListProps {
  merchants: Merchant[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
  emptyMessage: string
}

function MerchantList({ merchants, favoriteIds, onToggleFavorite, emptyMessage }: MerchantListProps) {
  const openCount = merchants.filter((merchant) => merchant.is_open).length

  return (
    <section>
      <p>
        Menampilkan {merchants.length} mitra ({openCount} sedang buka)
      </p>

      {merchants.length === 0 ? (
        <p>{emptyMessage}</p>
      ) : (
        <div className="merchant-list">
          {merchants.map((merchant) => (
            <MerchantCard
              key={merchant.id}
              merchant={merchant}
              isFavorite={favoriteIds.includes(merchant.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default MerchantList