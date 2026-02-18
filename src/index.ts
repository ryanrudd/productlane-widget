import './styles.css'

// ── API ──
export { ProductlaneClient, ProductlaneApiError } from './api/client'
export type {
  ApiError,
  Changelog,
  FeedbackOrigin,
  FeedbackRequest,
  FeedbackResponse,
  Issue,
  LatestChangelog,
  PainLevel,
  Project,
  Upvote,
  UpvoteRequest,
  Workspace,
  WorkspaceResponse,
} from './api/types'

// ── Context ──
export {
  ProductlaneProvider,
  useProductlane,
} from './context/ProductlaneProvider'
export type {
  ProductlaneConfig,
  ProductlaneProviderProps,
  ProductlaneUser,
} from './context/ProductlaneProvider'

// ── Hooks ──
export { useWorkspace } from './hooks/useWorkspace'
export type { UseWorkspaceReturn } from './hooks/useWorkspace'
export { useChangelogs } from './hooks/useChangelogs'
export type { UseChangelogsReturn } from './hooks/useChangelogs'
export { useFeedback } from './hooks/useFeedback'
export type { UseFeedbackReturn } from './hooks/useFeedback'
export { useProjects } from './hooks/useProjects'
export type { UseProjectsReturn } from './hooks/useProjects'
export { useUpvote } from './hooks/useUpvote'
export type { UseUpvoteReturn } from './hooks/useUpvote'

// ── Components ──
export { Widget } from './components/Widget'
export type { WidgetHandle, WidgetProps } from './components/Widget'
export { Launcher } from './components/Launcher'
export type { LauncherProps } from './components/Launcher'
export { WidgetPanel } from './components/WidgetPanel'
export type { WidgetPanelProps } from './components/WidgetPanel'
export { NavBar } from './components/NavBar'
export type { NavBarProps, TabId } from './components/NavBar'
export { ChangelogList } from './components/ChangelogList'
export type { ChangelogListProps } from './components/ChangelogList'
export { ChangelogEntry } from './components/ChangelogEntry'
export type { ChangelogEntryProps } from './components/ChangelogEntry'
export { FeedbackForm } from './components/FeedbackForm'
export type { FeedbackFormProps } from './components/FeedbackForm'
export { RoadmapList } from './components/RoadmapList'
export type { RoadmapListProps } from './components/RoadmapList'
