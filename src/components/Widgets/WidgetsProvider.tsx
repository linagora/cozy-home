import React, {
  ReactNode,
  createContext,
  useContext,
  useMemo,
  useState
} from 'react'

import type { WidgetSize } from '@linagora/twake-mui'

import { WIDGETS } from './registry'

interface WidgetsState {
  /** Ids of the widgets on Home, in their order */
  order: string[]
  setOrder: (order: string[]) => void
  sizes: Partial<Record<string, WidgetSize>>
  setSize: (id: string, size: WidgetSize) => void
  remove: (id: string) => void
}

const WidgetsContext = createContext<WidgetsState | null>(null)

/** The widgets on Home, or null outside of a WidgetsProvider */
export const useWidgets = (): WidgetsState | null => useContext(WidgetsContext)

/** The widgets of Home. Nothing is stored yet: a reload resets them. */
export const WidgetsProvider = ({
  children
}: {
  children: ReactNode
}): JSX.Element => {
  const [order, setOrder] = useState<string[]>(() =>
    WIDGETS.map(widget => widget.id)
  )
  const [sizes, setSizes] = useState<Partial<Record<string, WidgetSize>>>({})

  const value = useMemo(
    () => ({
      order,
      setOrder,
      sizes,
      setSize: (id: string, size: WidgetSize): void =>
        setSizes(prev => ({ ...prev, [id]: size })),
      remove: (id: string): void =>
        setOrder(prev => prev.filter(other => other !== id))
    }),
    [order, sizes]
  )

  return (
    <WidgetsContext.Provider value={value}>{children}</WidgetsContext.Provider>
  )
}
