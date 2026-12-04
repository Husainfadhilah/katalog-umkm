interface StatusBadgeProps {
  label: string
  variant: 'success' | 'warning' | 'danger' | 'neutral'
}

function StatusBadge({ label, variant }: StatusBadgeProps) {
  return <span className={`status-badge badge-${variant}`}>{label}</span>
}

export default StatusBadge