import { useState } from 'react'
import type { PainLevel } from '../api/types'
import { useFeedback } from '../hooks/useFeedback'
import { useProductlane } from '../context/ProductlaneProvider'
import { cn } from '../utils/cn'

export interface FeedbackFormProps {
  className?: string
}

const PAIN_LEVELS: { value: PainLevel; label: string }[] = [
  { value: 'LOW', label: 'Low' },
  { value: 'MEDIUM', label: 'Medium' },
  { value: 'HIGH', label: 'High' },
]

export function FeedbackForm({ className }: FeedbackFormProps) {
  const { user } = useProductlane()
  const { submit, loading, error, success } = useFeedback()
  const [text, setText] = useState('')
  const [painLevel, setPainLevel] = useState<PainLevel>('MEDIUM')
  const [email, setEmail] = useState(user?.email ?? '')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    await submit(text.trim(), painLevel, email || undefined)
    if (!error) {
      setText('')
      setPainLevel('MEDIUM')
    }
  }

  if (success) {
    return (
      <div className={cn('flex flex-col items-center justify-center px-4 py-12', className)}>
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-pl-success/10">
          <svg className="h-6 w-6 text-pl-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-sm font-medium text-pl-text">Thank you for your feedback!</p>
        <p className="mt-1 text-xs text-pl-text-secondary">We appreciate you taking the time.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={cn('space-y-4 px-4 py-4', className)}>
      {!user?.email && (
        <div>
          <label htmlFor="pl-email" className="mb-1 block text-xs font-medium text-pl-text-secondary">
            Email
          </label>
          <input
            id="pl-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-pl-border bg-pl-bg px-3 py-2 text-sm text-pl-text placeholder:text-pl-text-secondary/50 focus:border-pl-accent focus:outline-none focus:ring-1 focus:ring-pl-accent"
          />
        </div>
      )}

      <div>
        <label htmlFor="pl-feedback" className="mb-1 block text-xs font-medium text-pl-text-secondary">
          What's on your mind?
        </label>
        <textarea
          id="pl-feedback"
          required
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tell us what you think..."
          className="w-full resize-none rounded-lg border border-pl-border bg-pl-bg px-3 py-2 text-sm text-pl-text placeholder:text-pl-text-secondary/50 focus:border-pl-accent focus:outline-none focus:ring-1 focus:ring-pl-accent"
        />
      </div>

      <fieldset>
        <legend className="mb-2 text-xs font-medium text-pl-text-secondary">
          How much does this affect you?
        </legend>
        <div className="flex gap-2">
          {PAIN_LEVELS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setPainLevel(value)}
              className={cn(
                'flex-1 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
                painLevel === value
                  ? 'border-pl-accent bg-pl-accent/10 text-pl-accent'
                  : 'border-pl-border text-pl-text-secondary hover:border-pl-accent/50',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>

      {error && (
        <p className="text-xs text-pl-error">{error.message}</p>
      )}

      <button
        type="submit"
        disabled={loading || !text.trim()}
        className="w-full rounded-lg bg-pl-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-pl-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? 'Sending...' : 'Send Feedback'}
      </button>
    </form>
  )
}
