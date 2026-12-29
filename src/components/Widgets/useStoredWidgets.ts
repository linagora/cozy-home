import { useCallback, useRef, useState } from 'react'

import type { WidgetSize } from '@linagora/twake-mui'
import { hasQueryBeenLoaded, useClient } from 'cozy-client'
import flag from 'cozy-flags'
import log from 'cozy-logger'

import { useQueryWithRetry } from '@/hooks/useQueryWithRetry'
import { homeWidgetsConn } from '@/queries'

const HOME_WIDGETS_DOCTYPE = 'io.cozy.home.widgets'

/** A widget on Home, as stored */
export interface StoredWidget {
  /** Id of the widget in the registry */
  id: string
  /** Only the widgets of the registry exist for now */
  type: 'built-in'
  size: WidgetSize
}

/** The only document of io.cozy.home.widgets */
interface HomeWidgetsDoc {
  _id: string
  _rev: string
  /** In their order on the board, that gives their position */
  widgets: StoredWidget[]
}

type Change = (widgets: StoredWidget[]) => StoredWidget[]

interface StoredWidgets {
  widgets: StoredWidget[]
  /** Nothing can be changed before, as it would overwrite what is stored */
  isLoaded: boolean
  update: (change: Change) => void
}

/**
 * The widgets of Home, stored in io.cozy.home.widgets.
 * A change is displayed at once, then saved. If it cannot be, the widgets go
 * back to what is stored.
 */
export const useStoredWidgets = (): StoredWidgets => {
  const client = useClient()
  const query = useQueryWithRetry(homeWidgetsConn.query, {
    ...homeWidgetsConn,
    enabled: Boolean(flag('home.widgets.enabled'))
  })
  const isLoaded = Boolean(hasQueryBeenLoaded(query))
  const doc = (query.data as HomeWidgetsDoc[] | null)?.[0]

  // Widgets that are not saved yet. The ref gives the last ones to the save in
  // progress, the state displays them
  const unsavedRef = useRef<StoredWidget[] | null>(null)
  const [unsaved, setUnsaved] = useState<StoredWidget[] | null>(null)
  const isSavingRef = useRef(false)

  const update = useCallback(
    (change: Change): void => {
      if (!client || !isLoaded) return

      // From the store, and not from the last render, to have the last _rev
      const getDoc = (): HomeWidgetsDoc | undefined =>
        (
          client.getQueryFromState(homeWidgetsConn.as) as unknown as {
            data: HomeWidgetsDoc[] | null
          }
        ).data?.[0]

      const setWidgets = (widgets: StoredWidget[] | null): void => {
        unsavedRef.current = widgets
        setUnsaved(widgets)
      }

      // One save at a time: a second one with the same _rev would conflict
      const save = async (): Promise<void> => {
        if (isSavingRef.current) return

        isSavingRef.current = true
        try {
          let saved: StoredWidget[] | null = null
          while (unsavedRef.current !== saved) {
            saved = unsavedRef.current
            await client.save({
              ...getDoc(),
              _type: HOME_WIDGETS_DOCTYPE,
              widgets: saved
            })
          }
        } catch (error) {
          log('error', `Failed to save the widgets of Home: ${String(error)}`)
          // They may have been changed elsewhere
          client
            .query(homeWidgetsConn.query, { as: homeWidgetsConn.as })
            .catch(() => undefined)
        } finally {
          isSavingRef.current = false
          setWidgets(null)
        }
      }

      setWidgets(change(unsavedRef.current ?? getDoc()?.widgets ?? []))
      void save()
    },
    [client, isLoaded]
  )

  return { widgets: unsaved ?? doc?.widgets ?? [], isLoaded, update }
}
