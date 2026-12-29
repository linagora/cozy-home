import React, {
  ReactNode,
  createContext,
  useContext,
  useMemo,
  useState
} from 'react'

import type { WidgetSize } from '@linagora/twake-mui'

import { WidgetsGallery } from './WidgetsGallery'
import { WIDGETS } from './registry'
import { StoredWidget, useStoredWidgets } from './useStoredWidgets'

interface WidgetsState {
  /** The widgets on Home, in their order */
  added: StoredWidget[]
  isLoaded: boolean
  setOrder: (order: string[]) => void
  setSize: (id: string, size: WidgetSize) => void
  remove: (id: string) => void
  openGallery: () => void
}

const WidgetsContext = createContext<WidgetsState | null>(null)

/** The widgets on Home, or null outside of a WidgetsProvider */
export const useWidgets = (): WidgetsState | null => useContext(WidgetsContext)

/** Shares the widgets between the board of Home and the edit home panel */
export const WidgetsProvider = ({
  children
}: {
  children: ReactNode
}): JSX.Element => {
  const { widgets: added, isLoaded, update } = useStoredWidgets()
  const [galleryOpen, setGalleryOpen] = useState(false)

  const value = useMemo(
    () => ({
      added,
      isLoaded,
      setOrder: (order: string[]): void =>
        update(prev => [
          ...order.flatMap(id => prev.find(widget => widget.id === id) ?? []),
          // Those the board does not know are kept
          ...prev.filter(({ id }) => !order.includes(id))
        ]),
      setSize: (id: string, size: WidgetSize): void =>
        update(prev =>
          prev.map(widget => (widget.id === id ? { ...widget, size } : widget))
        ),
      remove: (id: string): void =>
        update(prev => prev.filter(widget => widget.id !== id)),
      openGallery: (): void => setGalleryOpen(true)
    }),
    [added, isLoaded, update]
  )

  const toggle = (id: string): void =>
    update(prev => {
      if (prev.some(widget => widget.id === id)) {
        return prev.filter(widget => widget.id !== id)
      }
      const widget = WIDGETS.find(other => other.id === id)
      return widget
        ? [...prev, { id, type: 'built-in', size: widget.size }]
        : prev
    })

  return (
    <WidgetsContext.Provider value={value}>
      {children}
      {galleryOpen && isLoaded && (
        <WidgetsGallery
          addedIds={added.map(({ id }) => id)}
          onToggle={toggle}
          onClose={() => setGalleryOpen(false)}
        />
      )}
    </WidgetsContext.Provider>
  )
}
