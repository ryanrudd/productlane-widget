import { useCallback, useState } from 'react'
import { useProductlane } from '../context/ProductlaneProvider'

export interface UseUpvoteReturn {
  upvote: (projectId: string, email?: string) => Promise<string | undefined>
  removeUpvote: (id: string) => Promise<void>
  loading: boolean
  error: Error | null
}

export function useUpvote(): UseUpvoteReturn {
  const { client, user } = useProductlane()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const upvote = useCallback(
    async (projectId: string, email?: string): Promise<string | undefined> => {
      const resolvedEmail = email ?? user?.email
      if (!resolvedEmail) {
        setError(new Error('Email is required to upvote'))
        return undefined
      }

      setLoading(true)
      setError(null)

      try {
        const result = await client.upvote({ email: resolvedEmail, projectId })
        return result.id
      } catch (err) {
        setError(err instanceof Error ? err : new Error(String(err)))
        return undefined
      } finally {
        setLoading(false)
      }
    },
    [client, user],
  )

  const removeUpvote = useCallback(
    async (id: string) => {
      setLoading(true)
      setError(null)

      try {
        await client.removeUpvote(id)
      } catch (err) {
        setError(err instanceof Error ? err : new Error(String(err)))
      } finally {
        setLoading(false)
      }
    },
    [client],
  )

  return { upvote, removeUpvote, loading, error }
}
