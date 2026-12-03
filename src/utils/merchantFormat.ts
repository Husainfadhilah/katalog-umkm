export function formatMinOrder(amount: number): string {
  if (amount === 0) {
    return 'Tanpa minimal order'
  }

  const rupiah = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)

  return `Min. order ${rupiah}`
}