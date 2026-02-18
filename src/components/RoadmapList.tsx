import { useCallback, useState } from 'react'
import { useProjects } from '../hooks/useProjects'
import { useUpvote } from '../hooks/useUpvote'
import { useProductlane } from '../context/ProductlaneProvider'
import { cn } from '../utils/cn'

export interface RoadmapListProps {
  className?: string
  language?: string
}

export function RoadmapList({ className, language }: RoadmapListProps) {
  const { user } = useProductlane()
  const { projects, loading, error } = useProjects(language)
  const { upvote, removeUpvote } = useUpvote()

  // Track upvote state per project: { projectId: upvoteId | 'pending' }
  const [upvoteState, setUpvoteState] = useState<Record<string, string>>({})
  // Optimistic upvote count adjustments
  const [countAdj, setCountAdj] = useState<Record<string, number>>({})
  // Email prompt
  const [emailPrompt, setEmailPrompt] = useState<string | null>(null)
  const [emailInput, setEmailInput] = useState('')

  const handleUpvote = useCallback(
    async (projectId: string) => {
      const email = user?.email
      if (!email) {
        setEmailPrompt(projectId)
        return
      }

      const existing = upvoteState[projectId]
      if (existing) {
        // Remove upvote
        setUpvoteState((s) => {
          const next = { ...s }
          delete next[projectId]
          return next
        })
        setCountAdj((s) => ({ ...s, [projectId]: (s[projectId] ?? 0) - 1 }))
        await removeUpvote(existing)
      } else {
        // Add upvote (optimistic)
        setUpvoteState((s) => ({ ...s, [projectId]: 'pending' }))
        setCountAdj((s) => ({ ...s, [projectId]: (s[projectId] ?? 0) + 1 }))
        const id = await upvote(projectId, email)
        if (id) {
          setUpvoteState((s) => ({ ...s, [projectId]: id }))
        } else {
          // Revert
          setUpvoteState((s) => {
            const next = { ...s }
            delete next[projectId]
            return next
          })
          setCountAdj((s) => ({ ...s, [projectId]: (s[projectId] ?? 0) - 1 }))
        }
      }
    },
    [user, upvoteState, upvote, removeUpvote],
  )

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!emailPrompt || !emailInput.trim()) return
    const projectId = emailPrompt
    setEmailPrompt(null)

    setUpvoteState((s) => ({ ...s, [projectId]: 'pending' }))
    setCountAdj((s) => ({ ...s, [projectId]: (s[projectId] ?? 0) + 1 }))
    const id = await upvote(projectId, emailInput.trim())
    if (id) {
      setUpvoteState((s) => ({ ...s, [projectId]: id }))
    } else {
      setUpvoteState((s) => {
        const next = { ...s }
        delete next[projectId]
        return next
      })
      setCountAdj((s) => ({ ...s, [projectId]: (s[projectId] ?? 0) - 1 }))
    }
    setEmailInput('')
  }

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
        Failed to load roadmap
      </div>
    )
  }

  if (projects.length === 0) {
    return (
      <div className={cn('px-4 py-12 text-center text-sm text-pl-text-secondary', className)}>
        No projects yet
      </div>
    )
  }

  return (
    <div className={cn('divide-y divide-pl-border', className)}>
      {emailPrompt && (
        <div className="border-b border-pl-border bg-pl-bg-secondary px-4 py-3">
          <form onSubmit={handleEmailSubmit} className="flex gap-2">
            <input
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Your email to upvote"
              className="flex-1 rounded-lg border border-pl-border bg-pl-bg px-3 py-1.5 text-sm text-pl-text focus:border-pl-accent focus:outline-none focus:ring-1 focus:ring-pl-accent"
              autoFocus
            />
            <button
              type="submit"
              className="rounded-lg bg-pl-accent px-3 py-1.5 text-xs font-medium text-white hover:bg-pl-accent-hover"
            >
              Vote
            </button>
            <button
              type="button"
              onClick={() => setEmailPrompt(null)}
              className="rounded-lg border border-pl-border px-3 py-1.5 text-xs text-pl-text-secondary hover:bg-pl-bg-secondary"
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      {projects.map((project) => {
        const isUpvoted = !!upvoteState[project.id]
        const displayVotes = project.upvotes + (countAdj[project.id] ?? 0)

        return (
          <div key={project.id} className="flex items-start gap-3 px-4 py-3">
            <button
              type="button"
              onClick={() => handleUpvote(project.id)}
              className={cn(
                'flex min-w-[3rem] flex-col items-center rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors',
                isUpvoted
                  ? 'border-pl-accent bg-pl-accent/10 text-pl-accent'
                  : 'border-pl-border text-pl-text-secondary hover:border-pl-accent/50 hover:text-pl-accent',
              )}
            >
              <svg
                className="mb-0.5 h-4 w-4"
                fill={isUpvoted ? 'currentColor' : 'none'}
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
              </svg>
              {displayVotes}
            </button>
            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-medium text-pl-text">{project.name}</h4>
              {project.description && (
                <p className="mt-0.5 text-xs text-pl-text-secondary line-clamp-2">
                  {project.description}
                </p>
              )}
              {project.progress != null && project.progress > 0 && (
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-pl-border">
                  <div
                    className="h-full rounded-full bg-pl-accent transition-all"
                    style={{ width: `${Math.min(100, project.progress)}%` }}
                  />
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
