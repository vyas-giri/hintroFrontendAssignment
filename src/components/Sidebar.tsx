import {
  BookOpenIcon,
  ChatBubbleLeftRightIcon,
  ChatBubbleOvalLeftEllipsisIcon,
  ClockIcon,
  Cog6ToothIcon,
  RectangleStackIcon,
  Squares2X2Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline'

type SidebarProps = {
  onClose?: () => void
  active?: string
}

const navItems = [
  { label: 'Dashboard', icon: Squares2X2Icon },
  { label: 'Call Insights', icon: ChatBubbleLeftRightIcon },
  { label: 'Knowledge Base', icon: BookOpenIcon },
  { label: 'Prompts', icon: RectangleStackIcon },
  { label: 'Boxy Controls', icon: Cog6ToothIcon },
]

const secondaryItems = [
  { label: 'Feedback History', icon: ClockIcon },
  { label: 'Feedback', icon: ChatBubbleOvalLeftEllipsisIcon },
]

const Sidebar = ({ onClose, active = 'Dashboard' }: SidebarProps) => {
  return (
    <aside className="flex h-full w-60 flex-col gap-8 border-r border-ink-200 bg-white px-5 py-6">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-ink-900">Hintro</p>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-ink-200 p-1 text-ink-500"
            aria-label="Close navigation"
          >
            <XMarkIcon className="h-4 w-4" />
          </button>
        ) : null}
      </div>
      <nav className="space-y-1">
        {navItems.map(({ label, icon: Icon }) => {
          const isActive = label === active
          return (
            <button
              key={label}
              type="button"
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                isActive
                  ? 'bg-ink-100 text-ink-900'
                  : 'text-ink-600 hover:bg-ink-100'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          )
        })}
      </nav>
      <div className="mt-auto space-y-2">
        {secondaryItems.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-xs font-semibold text-ink-600 hover:bg-ink-100"
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
        <button
          type="button"
          className="mt-2 w-full rounded-lg bg-ink-200 px-3 py-2 text-xs font-semibold text-ink-700"
        >
          Upgrade
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
