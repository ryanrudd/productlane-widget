import { cn } from '../utils/cn'
import { useWorkspace } from '../hooks/useWorkspace'

export type TabId = 'changelog' | 'feedback' | 'roadmap'

export interface NavBarProps {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
  tabs?: TabId[]
}

const TAB_LABELS: Record<TabId, string> = {
  changelog: 'Changelog',
  feedback: 'Feedback',
  roadmap: 'Roadmap',
}

export function NavBar({
  activeTab,
  onTabChange,
  tabs = ['changelog', 'feedback', 'roadmap'],
}: NavBarProps) {
  const { workspace } = useWorkspace()

  return (
    <div className="border-b border-pl-border bg-pl-bg px-4 pt-3 pb-0">
      {workspace && (
        <div className="mb-3 flex items-center gap-2">
          {workspace.logoUrl && (
            <img
              src={workspace.logoUrl}
              alt={workspace.name}
              className="h-6 w-6 rounded object-contain"
            />
          )}
          <span className="text-sm font-semibold text-pl-text">{workspace.name}</span>
        </div>
      )}
      <nav className="flex gap-1" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => onTabChange(tab)}
            className={cn(
              'relative px-3 pb-2.5 text-sm font-medium transition-colors',
              activeTab === tab
                ? 'text-pl-accent'
                : 'text-pl-text-secondary hover:text-pl-text',
            )}
          >
            {TAB_LABELS[tab]}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-pl-accent" />
            )}
          </button>
        ))}
      </nav>
    </div>
  )
}
