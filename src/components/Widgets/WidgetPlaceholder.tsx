import React from 'react'

import { Box, Stack } from '@mui/material'

/** Stands for the content of a widget until its application provides it */
export const WidgetPlaceholder = ({
  lines = 3
}: {
  lines?: number
}): JSX.Element => (
  <Stack aria-hidden spacing={1} sx={{ flex: 1 }}>
    {Array.from({ length: lines }, (_, index) => (
      <Box
        key={index}
        sx={{
          flex: 1,
          minHeight: 12,
          borderRadius: '12px',
          backgroundColor: 'action.hover'
        }}
      />
    ))}
  </Stack>
)
