import type { ReactNode } from 'react'

const toneStyles: Record<string, string> = {
  pink: 'bg-accent-pink/20 text-accent-pink',
  emerald: 'bg-accent-emerald/20 text-accent-emerald',
  violet: 'bg-accent-violet/20 text-accent-violet',
  amber: 'bg-accent-amber/20 text-accent-amber',
  sky: 'bg-accent-sky/20 text-accent-sky',
}

type StatCardProps = {
  label: string
  value: string | number
  icon: ReactNode
  helper?: string
  tone?: keyof typeof toneStyles
}

const StatCard = ({ label, value, icon, helper, tone = 'sky' }: StatCardProps) => {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-ink-200 bg-white px-3 py-2 shadow-sm">
      <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${toneStyles[tone]}`}>
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-xs text-ink-500">{label}</p>
        <p className="text-sm font-semibold text-ink-900">{value}</p>
      </div>
      {helper ? (
        <span className="rounded-full bg-ink-100 px-2 py-1 text-[10px] font-semibold text-ink-500">
          {helper}
        </span>
      ) : null}
    </div>
  )
}

export default StatCard
