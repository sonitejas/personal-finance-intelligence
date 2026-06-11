'use client'

import type { ReactNode } from 'react'

import { AppDataProvider } from '@/components/providers/app-data-provider'

export function AppProviders({ children }: { children: ReactNode }) {
  return <AppDataProvider>{children}</AppDataProvider>
}
