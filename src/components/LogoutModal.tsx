type LogoutModalProps = {
  open: boolean
  onClose: () => void
  onConfirm: () => void
}

const LogoutModal = ({ open, onClose, onConfirm }: LogoutModalProps) => {
  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-soft">
        <h2 className="text-lg font-semibold text-ink-900">Leaving already?</h2>
        <p className="mt-2 text-sm text-ink-500">
          Are you sure you want to log out? Your dashboard will stay right here.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  )
}

export default LogoutModal
