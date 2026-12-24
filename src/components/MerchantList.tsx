// src/components/MerchantList.tsx
import type { Merchant } from '../types/merchant'
import MerchantCard from './MerchantCard'

interface MerchantListProps {
  merchants: Merchant[]
  onDelete: (id: number) => void
}

function MerchantList({ merchants, onDelete }: MerchantListProps) {
  if (merchants.length === 0) {
    return <p>Belum ada mitra UMKM yang terdaftar.</p>
  }

  const openCount = merchants.filter((merchant) => merchant.is_open).length

  return (
    <section>
      <p>
        Menampilkan {merchants.length} mitra ({openCount} sedang buka)
      </p>
      <div className="merchant-list">
        {merchants.map((merchant) => (
          <MerchantCard
            key={merchant.id}
            merchant={merchant}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  )
}

export default MerchantList
