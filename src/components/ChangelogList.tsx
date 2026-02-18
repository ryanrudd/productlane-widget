import { useChangelogs } from '../hooks/useChangelogs'
import { cn } from '../utils/cn'
import { ChangelogEntry } from './ChangelogEntry'

export interface ChangelogListProps {
  className?: string
  language?: string
}

export function ChangelogList({ className, language }: ChangelogListProps) {
  const { changelogs, loading, error } = useChangelogs(language)

  if (loading) {
    return (
      <div className={cn('flex items-center justify-center py-12', className)}>
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-pl-accent border-t-transparent" />
      </div>
    )
  }

  if (error) {
    return (
      <div className={cn('px-4 py-12 text-center text-sm text-pl-error', className)}>
        Failed to load changelogs
      </div>
    )
  }

  if (changelogs.length === 0) {
    return (
      <div className={cn('px-4 py-12 text-center text-sm text-pl-text-secondary', className)}>
        No updates yet
      </div>
    )
  }

  return (
    <div className={cn('divide-y divide-pl-border', className)}>
      {changelogs
        .filter((c) => c.published && !c.archived)
        .map((changelog) => (
          <ChangelogEntry key={changelog.id} changelog={changelog} />
        ))}
    </div>
  )
}
