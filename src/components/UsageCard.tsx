type UsageCardProps = {
  title: string
  value: string
  subtitle: string
  progress?: number
}

const UsageCard = ({ title, value, subtitle, progress }: UsageCardProps) => {
  const safeProgress = typeof progress === 'number' ? Math.min(100, Math.max(0, progress)) : null

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-ink-200 bg-white px-4 py-3 shadow-sm">
      <div>
        <p className="text-xs text-ink-500">{title}</p>
        <p className="text-lg font-semibold text-ink-900">{value}</p>
        <p className="text-[11px] text-ink-500">{subtitle}</p>
      </div>
      {safeProgress !== null ? (
        <div className="space-y-2">
          <div className="h-2 w-full rounded-full bg-surface-300">
            <div
              className="h-2 rounded-full bg-ink-900"
              style={{ width: `${safeProgress}%` }}
            />
          </div>
          <p className="text-xs text-ink-500">{safeProgress}% used</p>
        </div>
      ) : null}
    </div>
  )
}

export default UsageCard
