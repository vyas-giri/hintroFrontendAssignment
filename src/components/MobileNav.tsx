import Sidebar from './Sidebar'

type MobileNavProps = {
  open: boolean
  onClose: () => void
}

const MobileNav = ({ open, onClose }: MobileNavProps) => {
  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40"
        aria-label="Close navigation"
      />
      <div className="absolute left-0 top-0 h-full w-64">
        <Sidebar onClose={onClose} />
      </div>
    </div>
  )
}

export default MobileNav
