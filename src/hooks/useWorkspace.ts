import { useEffect, useState } from 'react'
import type { LatestChangelog, Workspace } from '../api/types'
import { useProductlane } from '../context/ProductlaneProvider'

export interface UseWorkspaceReturn {
  workspace: Workspace | null
  latestChangelog: LatestChangelog | null
  loading: boolean
  error: Error | null
}

export function useWorkspace(): UseWorkspaceReturn {
  const { client, workspaceId } = useProductlane()
  const [workspace, setWorkspace] = useState<Workspace | null>(null)
  const [latestChangelog, setLatestChangelog] = useState<LatestChangelog | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    client
      .getWorkspace(workspaceId)
      .then((res) => {
        if (cancelled) return
        setWorkspace(res.workspace)
        setLatestChangelog(res.latestChangelog)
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
  }, [client, workspaceId])

  return { workspace, latestChangelog, loading, error }
}
