import type {
  ApiError,
  Changelog,
  FeedbackRequest,
  FeedbackResponse,
  Issue,
  Project,
  Upvote,
  UpvoteRequest,
  WorkspaceResponse,
} from './types'

const BASE_URL = 'https://productlane.com/api/v1'

export class ProductlaneApiError extends Error {
  code: string
  issues: { message: string }[]

  constructor(error: ApiError) {
    super(error.message)
    this.name = 'ProductlaneApiError'
    this.code = error.code
    this.issues = error.issues ?? []
  }
}

export class ProductlaneClient {
  private apiKey?: string

  constructor(apiKey?: string) {
    this.apiKey = apiKey
  }

  private async request<T>(
    path: string,
    options: RequestInit = {},
  ): Promise<T> {
    const res = await fetch(`${BASE_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(this.apiKey ? { Authorization: `Bearer ${this.apiKey}` } : {}),
        ...options.headers,
      },
    })

    if (!res.ok) {
      let error: ApiError
      try {
        error = await res.json()
      } catch {
        error = { message: res.statusText, code: String(res.status) }
      }
      throw new ProductlaneApiError(error)
    }

    // DELETE upvote returns empty body
    const text = await res.text()
    if (!text) return {} as T
    return JSON.parse(text) as T
  }

  // ── Workspace ──

  async getWorkspace(workspaceId: string): Promise<WorkspaceResponse> {
    return this.request<WorkspaceResponse>(`/workspaces/${encodeURIComponent(workspaceId)}`)
  }

  // ── Changelogs ──

  async getChangelogs(workspaceId: string, language?: string): Promise<Changelog[]> {
    const params = language ? `?language=${encodeURIComponent(language)}` : ''
    return this.request<Changelog[]>(`/changelogs/${encodeURIComponent(workspaceId)}${params}`)
  }

  async getChangelog(
    workspaceId: string,
    changelogId: string,
    language?: string,
  ): Promise<Changelog> {
    const params = language ? `?language=${encodeURIComponent(language)}` : ''
    return this.request<Changelog>(
      `/changelogs/${encodeURIComponent(workspaceId)}/${encodeURIComponent(changelogId)}${params}`,
    )
  }

  // ── Projects ──

  async getProjects(workspaceId: string, language?: string): Promise<Project[]> {
    const params = language ? `?language=${encodeURIComponent(language)}` : ''
    return this.request<Project[]>(`/projects/${encodeURIComponent(workspaceId)}${params}`)
  }

  async getProject(
    workspaceId: string,
    projectId: string,
    language?: string,
  ): Promise<Project> {
    const params = language ? `?language=${encodeURIComponent(language)}` : ''
    return this.request<Project>(
      `/projects/${encodeURIComponent(workspaceId)}/${encodeURIComponent(projectId)}${params}`,
    )
  }

  // ── Issues ──

  async getIssues(workspaceId: string, language?: string): Promise<Issue[]> {
    const params = language ? `?language=${encodeURIComponent(language)}` : ''
    return this.request<Issue[]>(`/issues/${encodeURIComponent(workspaceId)}${params}`)
  }

  async getIssue(
    workspaceId: string,
    issueId: string,
    language?: string,
  ): Promise<Issue> {
    const params = language ? `?language=${encodeURIComponent(language)}` : ''
    return this.request<Issue>(
      `/issues/${encodeURIComponent(workspaceId)}/${encodeURIComponent(issueId)}${params}`,
    )
  }

  // ── Feedback ──

  async submitFeedback(data: FeedbackRequest): Promise<FeedbackResponse> {
    return this.request<FeedbackResponse>('/feedback', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // ── Upvotes ──

  async upvote(data: UpvoteRequest): Promise<Upvote> {
    return this.request<Upvote>('/portal/upvotes', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async removeUpvote(id: string): Promise<void> {
    await this.request<Record<string, never>>(`/portal/upvotes/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })
  }

  async getUpvotes(projectId?: string, issueId?: string): Promise<Upvote[]> {
    const params = new URLSearchParams()
    if (projectId) params.set('projectId', projectId)
    if (issueId) params.set('issueId', issueId)
    const qs = params.toString() ? `?${params.toString()}` : ''
    return this.request<Upvote[]>(`/portal/upvotes${qs}`)
  }
}
