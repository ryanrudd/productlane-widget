import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../utils/cn'

export interface WidgetPanelProps {
  open: boolean
  onClose: () => void
  position?: 'left' | 'right' | 'center'
  children: ReactNode
  className?: string
}

export function WidgetPanel({ open, onClose, position = 'right', children, className }: WidgetPanelProps) {
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)

  // Mount on first open, animate in
  useEffect(() => {
    if (open) {
      setMounted(true)
      // Defer to next frame for CSS transition
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true))
      })
    } else {
      setVisible(false)
      const timer = setTimeout(() => setMounted(false), 200)
      return () => clearTimeout(timer)
    }
  }, [open])

  if (!mounted) return null

  return createPortal(
    <>
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 z-[9998] bg-black/20 transition-opacity duration-200',
          visible ? 'opacity-100' : 'opacity-0',
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          'fixed bottom-24 z-[9999] flex max-h-[min(600px,calc(100vh-120px))] w-[380px] flex-col overflow-hidden rounded-2xl border border-pl-border bg-pl-bg shadow-2xl transition-all duration-200',
          position === 'right' && 'right-5',
          position === 'left' && 'left-5',
          position === 'center' && 'left-1/2 -translate-x-1/2',
          visible
            ? 'translate-y-0 opacity-100'
            : 'translate-y-4 opacity-0',
          className,
        )}
      >
        {children}
      </div>
    </>,
    document.body,
  )
}
