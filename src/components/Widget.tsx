import { forwardRef, useCallback, useImperativeHandle, useState } from 'react'
import { Launcher } from './Launcher'
import { WidgetPanel } from './WidgetPanel'
import { NavBar, type TabId } from './NavBar'
import { ChangelogList } from './ChangelogList'
import { FeedbackForm } from './FeedbackForm'
import { RoadmapList } from './RoadmapList'

export interface WidgetHandle {
  open: () => void
  close: () => void
  toggle: () => void
}

export interface WidgetProps {
  position?: 'left' | 'right' | 'center'
  tabs?: TabId[]
  defaultTab?: TabId
  launcherClassName?: string
  panelClassName?: string
}

export const Widget = forwardRef<WidgetHandle, WidgetProps>(function Widget(
  {
    position = 'right',
    tabs = ['changelog', 'feedback', 'roadmap'],
    defaultTab = 'changelog',
    launcherClassName,
    panelClassName,
  },
  ref,
) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<TabId>(defaultTab)

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((o) => !o), [])

  useImperativeHandle(ref, () => ({ open, close, toggle }), [open, close, toggle])

  return (
    <>
      <Launcher
        open={isOpen}
        onClick={toggle}
        position={position}
        className={launcherClassName}
      />
      <WidgetPanel
        open={isOpen}
        onClose={close}
        position={position}
        className={panelClassName}
      >
        <NavBar activeTab={activeTab} onTabChange={setActiveTab} tabs={tabs} />
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'changelog' && <ChangelogList />}
          {activeTab === 'feedback' && <FeedbackForm />}
          {activeTab === 'roadmap' && <RoadmapList />}
        </div>
      </WidgetPanel>
    </>
  )
})
