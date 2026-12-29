import React, { useState } from 'react'

import { Box, Divider } from '@mui/material'

import { Icon, Mosaic } from '@linagora/twake-icons'
import {
  Button,
  Widget,
  WidgetBoard,
  WidgetMoveOption,
  WidgetRemoveOption
} from '@linagora/twake-mui'
import type { WidgetSize } from '@linagora/twake-mui'
import flag from 'cozy-flags'
import { useI18n } from 'twake-i18n'

import { WidgetPlaceholder } from './WidgetPlaceholder'
import { useWidgets } from './WidgetsProvider'
import { HomeWidget, WIDGETS } from './registry'

// Four columns of the board and its three gaps
const BOARD_WIDTH = 1045

const BoardWidget = ({
  widget,
  size,
  onResize,
  onRemove
}: {
  widget: HomeWidget
  size: WidgetSize
  onResize: (size: WidgetSize) => void
  onRemove: () => void
}): JSX.Element => {
  const { t } = useI18n()
  // Only the last size is stored, not each step of the resize
  const [resizingSize, setResizingSize] = useState<WidgetSize | null>(null)

  return (
    <Widget
      title={t(`widgets.items.${widget.id}.title`)}
      icon={<Icon icon={widget.icon} size={18} />}
      size={resizingSize ?? size}
      onSizeChange={setResizingSize}
      onResizeEnd={newSize => {
        // Null when the corner was pressed without resizing
        if (resizingSize) onResize(newSize)
        setResizingSize(null)
      }}
      onRemove={onRemove}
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

/** The board of widgets of Home */
export const Widgets = (): JSX.Element | null => {
  const { t } = useI18n()
  const widgets = useWidgets()
  if (!widgets?.isLoaded) return null

  const { added, setOrder, setSize, remove, openGallery } = widgets
  // A stored widget may not exist in this version of Home
  const order = added
    .map(({ id }) => id)
    .filter(id => WIDGETS.some(widget => widget.id === id))

  const renderWidget = (id: string): JSX.Element | null => {
    const widget = WIDGETS.find(other => other.id === id)
    if (!widget) return null

    return (
      <BoardWidget
        widget={widget}
        size={added.find(other => other.id === id)?.size ?? widget.size}
        onResize={size => setSize(id, size)}
        onRemove={() => remove(id)}
      />
    )
  }

  return (
    <Box sx={{ width: '100%', maxWidth: BOARD_WIDTH, mx: 'auto', mb: 3 }}>
      <WidgetBoard
        order={order}
        onOrderChange={setOrder}
        renderWidget={renderWidget}
      />
      {/* Else the edit home panel, that offers it, is not displayed */}
      {!flag('home.wallpaper-personalization.enabled') && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
          <Button
            variant="outlined"
            startIcon={<Icon icon={Mosaic} />}
            onClick={openGallery}
          >
            {t('widgets.manage')}
          </Button>
        </Box>
      )}
    </Box>
  )
}
