// ── Workspace ──

export interface Workspace {
  id: string
  name: string
  domain: string
  darkMode: boolean | null
  backgroundColor: string
  darkModeBackgroundColor: string
  textColor: string
  darkModeTextColor: string
  accentColor: string
  darkModeAccentColor: string
  accentTextColor: string
  darkModeAccentTextColor: string
  buttonTextColor: string
  darkModeButtonTextColor: string
  customDomain: string | null
  logoLink: string | null
  logoUrl: string | null
  changelogPublic: boolean
}

export interface WorkspaceResponse {
  workspace: Workspace
  latestChangelog: LatestChangelog | null
}

export interface LatestChangelog {
  id: string
  title: string
  date: string | null
  published: boolean
  archived: boolean
  imageUrl: string | null
  projectId: string | null
  workspaceId: string
}

// ── Changelog ──

export interface Changelog {
  id: string
  createdAt: string
  updatedAt: string
  isDeleted: boolean
  version: number
  date: string | null
  published: boolean
  title: string
  notes: Record<string, unknown>
  archived: boolean
  imageUrl: string | null
  projectId: string | null
  workspaceId: string
}

// ── Project ──

export interface Project {
  id: string
  name: string
  description: string | null
  color: string | null
  createdAt: string
  icon: string | null
  linearProjectId: string | null
  linearTeamIds: string[]
  progress: number | null
  sortOrder: number
  state: string | null
  upvotes: number
  importanceScore: number
}

// ── Issue ──

export interface Issue {
  id: string
  identifier: string
  createdAt: string
  description: string | null
  descriptionData: Record<string, unknown> | null
  isDeleted: boolean
  isVisible: boolean | null
  linearTicketId: string
  priority: string
  projectId: string | null
  sortOrder: number
  status: string
  summary: string[]
  summaryUpdated: string | null
  team: string
  title: string
  updatedAt: string
  url: string
  version: number
  workspaceId: string
  upvotes: number
  importanceScore: number
}

// ── Feedback ──

export type PainLevel = 'UNKNOWN' | 'LOW' | 'MEDIUM' | 'HIGH'

export type FeedbackOrigin =
  | 'INAPP'
  | 'PORTAL'
  | 'SUPPORT_PORTAL'
  | 'API'
  | 'SLACK'
  | 'SLACK_CONNECT'
  | 'INTERCOM'
  | 'INTERCOM_ATTACHMENT'
  | 'ZENDESK_ATTACHMENT'
  | 'ZENDESK'
  | 'FRONT_ATTACHMENT'
  | 'EMAIL'
  | 'ZAPIER'
  | 'HUBSPOT'
  | 'PLAIN'
  | 'CALENDAR'
  | 'WIDGET'
  | 'AI_CHAT'
  | 'UPVOTE'

export interface FeedbackRequest {
  text: string
  painLevel: PainLevel
  email: string
  origin?: FeedbackOrigin
  projectId?: string
  issueId?: string
  notify?: {
    slack?: boolean
    email?: boolean
  }
}

export interface FeedbackResponse {
  id: string
}

// ── Upvote ──

export interface UpvoteRequest {
  email: string
  projectId?: string
  issueId?: string
}

export interface Upvote {
  id: string
  createdAt: string
  isDeleted: boolean
  version: number
  contactId: string
  issueId: string | null
  projectId: string | null
}

// ── Error ──

export interface ApiError {
  message: string
  code: string
  issues?: { message: string }[]
}
