import type { LucideIcon } from 'lucide-react'

export type ModuleStatus = 'foundation' | 'planned'

export interface PlatformModule {
  slug: string
  name: string
  shortName: string
  description: string
  planned: string[]
  status: ModuleStatus
  icon: LucideIcon
}

export interface HealthResponse {
  status: 'healthy'
  application: string
  version: string
}
