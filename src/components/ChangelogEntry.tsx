import { useState } from 'react'
import type { Changelog } from '../api/types'
import { cn } from '../utils/cn'

export interface ChangelogEntryProps {
  changelog: Changelog
  className?: string
}

function renderNotes(notes: Record<string, unknown>): string {
  // The notes field is a rich text JSON object (ProseMirror/Tiptap format).
  // We extract text content recursively for a simple display.
  function extractText(node: unknown): string {
    if (!node || typeof node !== 'object') return ''
    const n = node as Record<string, unknown>
    if (n.type === 'text' && typeof n.text === 'string') return n.text
    if (Array.isArray(n.content)) {
      return n.content.map(extractText).join('')
    }
    return ''
  }

  if (!notes.content) return ''
  if (!Array.isArray(notes.content)) return ''

  return notes.content
    .map((block: unknown) => {
      const text = extractText(block)
      return text
    })
    .filter(Boolean)
    .join('\n\n')
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return ''
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return dateStr
  }
}

export function ChangelogEntry({ changelog, className }: ChangelogEntryProps) {
  const [expanded, setExpanded] = useState(false)
  const content = renderNotes(changelog.notes)
  const preview = content.slice(0, 150)
  const hasMore = content.length > 150

  return (
    <article
      className={cn(
        'border-b border-pl-border px-4 py-4 last:border-b-0',
        className,
      )}
    >
      {changelog.imageUrl && (
        <img
          src={changelog.imageUrl}
          alt=""
          className="mb-3 w-full rounded-lg object-cover"
          style={{ maxHeight: 180 }}
        />
      )}
      <time className="text-xs text-pl-text-secondary">
        {formatDate(changelog.date)}
      </time>
      <h3 className="mt-1 text-base font-semibold text-pl-text">
        {changelog.title}
      </h3>
      {content && (
        <div className="mt-2 text-sm leading-relaxed text-pl-text-secondary whitespace-pre-line">
          {expanded || !hasMore ? content : `${preview}...`}
          {hasMore && (
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="ml-1 text-pl-accent hover:underline"
            >
              {expanded ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>
      )}
    </article>
  )
}
