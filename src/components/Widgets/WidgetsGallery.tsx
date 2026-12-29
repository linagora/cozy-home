import React, { useState } from 'react'

import { Box, Card, IconButton, Stack, Typography } from '@mui/material'

import { Check, Cross, Icon, PlusSmall } from '@linagora/twake-icons'
import { Button, Chip, Dialog, SearchBar } from '@linagora/twake-mui'
import { useI18n } from 'twake-i18n'

import { WidgetPlaceholder } from './WidgetPlaceholder'
import { CATEGORIES, HomeWidget, WIDGETS, WidgetCategory } from './registry'

const normalize = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

const GalleryCard = ({
  widget,
  added,
  onToggle
}: {
  widget: HomeWidget
  added: boolean
  onToggle: (id: string) => void
}): JSX.Element => {
  const { t } = useI18n()
  const title = t(`widgets.items.${widget.id}.title`)

  return (
    <Card variant="outlined" sx={{ borderRadius: '20px', padding: 3 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Icon icon={widget.icon} size={24} />
        <Typography variant="h5" noWrap sx={{ flex: 1 }}>
          {title}
        </Typography>
        <Button
          variant="text"
          size="small"
          aria-pressed={added}
          aria-label={t(`widgets.gallery.${added ? 'remove' : 'add'}Label`, {
            title
          })}
          startIcon={<Icon icon={added ? Check : PlusSmall} />}
          color={added ? 'success' : 'primary'}
          onClick={() => onToggle(widget.id)}
        >
          {t(`widgets.gallery.${added ? 'added' : 'add'}`)}
        </Button>
      </Stack>
      <Typography variant="body2" color="textSecondary">
        {t(`widgets.items.${widget.id}.description`)}
      </Typography>
      <Box
        sx={{
          marginTop: 2,
          padding: 2,
          borderRadius: '12px',
          backgroundColor: 'action.hover'
        }}
      >
        <Stack
          sx={{
            height: 120,
            padding: 1.5,
            borderRadius: '12px',
            backgroundColor: 'background.paper'
          }}
        >
          <WidgetPlaceholder />
        </Stack>
      </Box>
    </Card>
  )
}

/** Where widgets are added to and removed from Home */
export const WidgetsGallery = ({
  addedIds,
  onToggle,
  onClose
}: {
  addedIds: string[]
  onToggle: (id: string) => void
  onClose: () => void
}): JSX.Element => {
  const { t } = useI18n()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<WidgetCategory>('all')

  const query = normalize(search.trim())
  const widgets = WIDGETS.filter(
    widget =>
      (category === 'all' || widget.category === category) &&
      normalize(
        `${t(`widgets.items.${widget.id}.title`)} ${t(
          `widgets.items.${widget.id}.description`
        )}`
      ).includes(query)
  )

  return (
    <Dialog
      open
      size="large"
      // Room for three columns of widgets
      sx={{
        '& .MuiDialog-paper:not(.MuiDialog-paperFullScreen)': {
          width: '100%',
          maxWidth: 1040
        }
      }}
      aria-labelledby="widgets-gallery-title"
      onClose={onClose}
    >
      {/* The header stays in place: only the widgets scroll */}
      <Box
        sx={{ flexShrink: 0, padding: { xs: 2, sm: 3 }, pb: { xs: 0, sm: 0 } }}
      >
        <Stack direction="row" sx={{ alignItems: 'flex-start' }}>
          <Box sx={{ flex: 1 }}>
            <Typography
              id="widgets-gallery-title"
              variant="h3"
              className="u-mb-half"
            >
              {t('widgets.gallery.title')}
            </Typography>
            <Typography variant="subtitle1" color="textSecondary">
              {t('widgets.gallery.subtitle')}
            </Typography>
          </Box>
          <IconButton aria-label={t('widgets.gallery.close')} onClick={onClose}>
            <Icon icon={Cross} />
          </IconButton>
        </Stack>

        <SearchBar
          type="search"
          size="medium"
          elevation={0}
          placeholder={t('widgets.gallery.search')}
          componentsProps={{
            inputBase: {
              inputProps: { 'aria-label': t('widgets.gallery.search') }
            }
          }}
          value={search}
          onChange={event => setSearch(event.target.value)}
          onClear={() => setSearch('')}
          sx={{ marginTop: 2, maxWidth: 660 }}
        />

        <Stack
          direction="row"
          useFlexGap
          spacing={1}
          sx={{ my: 2, flexWrap: 'wrap' }}
        >
          {CATEGORIES.map(name => (
            <Chip
              key={name}
              clickable
              aria-pressed={category === name}
              color={category === name ? 'primary' : 'default'}
              variant={category === name ? 'filled' : 'outlined'}
              label={t(`widgets.categories.${name}`)}
              onClick={() => setCategory(name)}
            />
          ))}
        </Stack>
      </Box>

      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          padding: { xs: 2, sm: 3 },
          pt: { xs: 0, sm: 0 }
        }}
      >
        <Stack direction="row" sx={{ alignItems: 'center', mb: 2 }}>
          <Typography variant="h4" component="h3" sx={{ flex: 1 }}>
            {t('widgets.gallery.builtIn')}
          </Typography>
          {/* Custom widgets do not exist yet */}
          <Button
            variant="outlined"
            disabled
            startIcon={<Icon icon={PlusSmall} />}
          >
            {t('widgets.gallery.create')}
          </Button>
        </Stack>

        {widgets.length === 0 && (
          <Typography color="textSecondary">
            {t('widgets.gallery.noResult')}
          </Typography>
        )}
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))'
          }}
        >
          {widgets.map(widget => (
            <GalleryCard
              key={widget.id}
              widget={widget}
              added={addedIds.includes(widget.id)}
              onToggle={onToggle}
            />
          ))}
        </Box>
      </Box>
    </Dialog>
  )
}
