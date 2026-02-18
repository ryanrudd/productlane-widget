import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { ProductlaneClient } from '../api/client'

export interface ProductlaneUser {
  email: string
  name?: string
}

export interface ProductlaneConfig {
  workspaceId: string
  apiKey?: string
  user?: ProductlaneUser
  position?: 'left' | 'right' | 'center'
}

interface ProductlaneContextValue extends ProductlaneConfig {
  client: ProductlaneClient
}

const ProductlaneContext = createContext<ProductlaneContextValue | null>(null)

export function useProductlane(): ProductlaneContextValue {
  const ctx = useContext(ProductlaneContext)
  if (!ctx) {
    throw new Error('useProductlane must be used within a <ProductlaneProvider>')
  }
  return ctx
}

export interface ProductlaneProviderProps extends ProductlaneConfig {
  children: ReactNode
}

export function ProductlaneProvider({
  children,
  workspaceId,
  apiKey,
  user,
  position = 'right',
}: ProductlaneProviderProps) {
  const client = useMemo(() => new ProductlaneClient(apiKey), [apiKey])

  const value = useMemo<ProductlaneContextValue>(
    () => ({ workspaceId, apiKey, user, position, client }),
    [workspaceId, apiKey, user, position, client],
  )

  return (
    <ProductlaneContext.Provider value={value}>
      {children}
    </ProductlaneContext.Provider>
  )
}
