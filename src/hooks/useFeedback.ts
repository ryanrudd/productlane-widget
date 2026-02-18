import { useCallback, useState } from 'react'
import type { PainLevel } from '../api/types'
import { useProductlane } from '../context/ProductlaneProvider'

export interface UseFeedbackReturn {
  submit: (text: string, painLevel: PainLevel, email?: string) => Promise<void>
  loading: boolean
  error: Error | null
  success: boolean
}

export function useFeedback(): UseFeedbackReturn {
  const { client, user } = useProductlane()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const [success, setSuccess] = useState(false)

  const submit = useCallback(
    async (text: string, painLevel: PainLevel, email?: string) => {
      const resolvedEmail = email ?? user?.email
      if (!resolvedEmail) {
        setError(new Error('Email is required to submit feedback'))
        return
      }

      setLoading(true)
      setError(null)
      setSuccess(false)

      try {
        await client.submitFeedback({
          text,
          painLevel,
          email: resolvedEmail,
          origin: 'WIDGET',
        })
        setSuccess(true)
      } catch (err) {
        setError(err instanceof Error ? err : new Error(String(err)))
      } finally {
        setLoading(false)
      }
    },
    [client, user],
  )

  return { submit, loading, error, success }
}
