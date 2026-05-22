import type { CallSession } from '../api/types'
import { EllipsisVerticalIcon } from '@heroicons/react/24/outline'
import { formatDate, formatTime } from '../utils/formatters'

const CallItem = ({ session }: { session: CallSession }) => {
  const participants = session.participants.filter((person) => !person.isUser)
  const participantLabel = participants.length ? participants[0].name : 'Client'
  const dateLabel = formatDate(session.started_at)
  const timeLabel = formatTime(session.started_at)
  const initial = session.description.charAt(0).toUpperCase() || 'C'

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-ink-200 bg-white px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 text-xs font-semibold text-violet-600">
          {initial}
        </div>
        <div>
          <p className="text-sm font-semibold text-ink-900">{session.description}</p>
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-500">
            <span>{participantLabel}</span>
            <span className="h-1 w-1 rounded-full bg-ink-300" />
            <span>{dateLabel}</span>
            <span className="h-1 w-1 rounded-full bg-ink-300" />
            <span>{session.client}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3 text-xs text-ink-500">
        <span>{timeLabel}</span>
        <button type="button" className="rounded-full p-1 text-ink-400 hover:text-ink-700">
          <EllipsisVerticalIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

export default CallItem
