import { useEffect, useState } from 'react'
import { cn } from '../utils/cn'
import { useWorkspace } from '../hooks/useWorkspace'

const STORAGE_KEY = 'productlane-last-seen-changelog'

export interface LauncherProps {
  open: boolean
  onClick: () => void
  position?: 'left' | 'right' | 'center'
  className?: string
}

export function Launcher({ open, onClick, position = 'right', className }: LauncherProps) {
  const { latestChangelog } = useWorkspace()
  const [hasNew, setHasNew] = useState(false)

  useEffect(() => {
    if (!latestChangelog?.date) return
    try {
      const lastSeen = localStorage.getItem(STORAGE_KEY)
      if (!lastSeen || new Date(latestChangelog.date) > new Date(lastSeen)) {
        setHasNew(true)
      }
    } catch {
      // localStorage unavailable
    }
  }, [latestChangelog])

  useEffect(() => {
    if (open && latestChangelog?.date) {
      try {
        localStorage.setItem(STORAGE_KEY, latestChangelog.date)
        setHasNew(false)
      } catch {
        // localStorage unavailable
      }
    }
  }, [open, latestChangelog])

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? 'Close widget' : 'Open widget'}
      className={cn(
        'fixed bottom-5 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-pl-accent text-white shadow-lg transition-all duration-200 hover:bg-pl-accent-hover hover:shadow-xl active:scale-95',
        position === 'right' && 'right-5',
        position === 'left' && 'left-5',
        position === 'center' && 'left-1/2 -translate-x-1/2',
        className,
      )}
    >
      {hasNew && !open && (
        <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-pl-error" />
      )}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn('h-6 w-6 transition-transform duration-200', open && 'rotate-45')}
      >
        {open ? (
          <>
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </>
        ) : (
          <>
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </>
        )}
      </svg>
    </button>
  )
}
