import React from 'react'

import { Box, Divider } from '@mui/material'

import { Icon } from '@linagora/twake-icons'
import {
  Widget,
  WidgetBoard,
  WidgetMoveOption,
  WidgetRemoveOption
} from '@linagora/twake-mui'
import { useI18n } from 'twake-i18n'

import { WidgetPlaceholder } from './WidgetPlaceholder'
import { useWidgets } from './WidgetsProvider'
import { WIDGETS } from './registry'

// Four columns of the board and its three gaps
const BOARD_WIDTH = 1045

/** The board of widgets of Home */
export const Widgets = (): JSX.Element | null => {
  const { t } = useI18n()
  const widgets = useWidgets()
  if (!widgets) return null

  const { order, setOrder, sizes, setSize, remove } = widgets

  const renderWidget = (id: string): JSX.Element | null => {
    const widget = WIDGETS.find(other => other.id === id)
    if (!widget) return null

    return (
      <Widget
        title={t(`widgets.items.${id}.title`)}
        icon={<Icon icon={widget.icon} size={18} />}
        size={sizes[id] ?? widget.size}
        onSizeChange={size => setSize(id, size)}
        onRemove={() => remove(id)}
        options={
          <>
            <WidgetMoveOption />
            <Divider />
            <WidgetRemoveOption />
          </>
        }
      >
        <WidgetPlaceholder />
      </Widget>
    )
  }

  return (
    <Box sx={{ width: '100%', maxWidth: BOARD_WIDTH, mx: 'auto', mb: 3 }}>
      <WidgetBoard
        order={order}
        onOrderChange={setOrder}
        renderWidget={renderWidget}
      />
    </Box>
  )
}
