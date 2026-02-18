import { useEffect, useState } from 'react'
import type { Project } from '../api/types'
import { useProductlane } from '../context/ProductlaneProvider'

export interface UseProjectsReturn {
  projects: Project[]
  loading: boolean
  error: Error | null
}

export function useProjects(language?: string): UseProjectsReturn {
  const { client, workspaceId } = useProductlane()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    client
      .getProjects(workspaceId, language)
      .then((data) => {
        if (cancelled) return
        setProjects(data)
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

  return { projects, loading, error }
}
