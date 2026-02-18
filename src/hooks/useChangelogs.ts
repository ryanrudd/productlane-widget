import { useEffect, useState } from 'react'
import type { Changelog } from '../api/types'
import { useProductlane } from '../context/ProductlaneProvider'

export interface UseChangelogsReturn {
  changelogs: Changelog[]
  loading: boolean
  error: Error | null
}

export function useChangelogs(language?: string): UseChangelogsReturn {
  const { client, workspaceId } = useProductlane()
  const [changelogs, setChangelogs] = useState<Changelog[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    client
      .getChangelogs(workspaceId, language)
      .then((data) => {
        if (cancelled) return
        setChangelogs(data)
      })
      .catch((err) => {
        if (cancelled) return
        setError(err instanceof Error ? err : new Error(String(err)))
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [client, workspaceId, language])

  return { changelogs, loading, error }
}
