import React, {
  ReactNode,
  createContext,
  useContext,
  useMemo,
  useState
} from 'react'

import type { WidgetSize } from '@linagora/twake-mui'

import { WidgetsGallery } from './WidgetsGallery'

interface WidgetsState {
  /** Ids of the widgets on Home, in their order */
  order: string[]
  setOrder: (order: string[]) => void
  sizes: Partial<Record<string, WidgetSize>>
  setSize: (id: string, size: WidgetSize) => void
  remove: (id: string) => void
  openGallery: () => void
}

const WidgetsContext = createContext<WidgetsState | null>(null)

/** The widgets on Home, or null outside of a WidgetsProvider */
export const useWidgets = (): WidgetsState | null => useContext(WidgetsContext)

/**
 * Shares the widgets between the board of Home and the edit home panel.
 * Nothing is stored yet: a reload resets them.
 */
export const WidgetsProvider = ({
  children
}: {
  children: ReactNode
}): JSX.Element => {
  // Home has no widget until the user adds one
  const [order, setOrder] = useState<string[]>([])
  const [sizes, setSizes] = useState<Partial<Record<string, WidgetSize>>>({})
  const [galleryOpen, setGalleryOpen] = useState(false)

  const value = useMemo(
    () => ({
      order,
      setOrder,
      sizes,
      setSize: (id: string, size: WidgetSize): void =>
        setSizes(prev => ({ ...prev, [id]: size })),
      remove: (id: string): void =>
        setOrder(prev => prev.filter(other => other !== id)),
      openGallery: (): void => setGalleryOpen(true)
    }),
    [order, sizes]
  )

  const toggle = (id: string): void =>
    setOrder(prev =>
      prev.includes(id) ? prev.filter(other => other !== id) : [...prev, id]
    )

  return (
    <WidgetsContext.Provider value={value}>
      {children}
      {galleryOpen && (
        <WidgetsGallery
          addedIds={order}
          onToggle={toggle}
          onClose={() => setGalleryOpen(false)}
        />
      )}
    </WidgetsContext.Provider>
  )
}
