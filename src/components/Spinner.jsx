import React from 'react'

import { Box, CircularProgress } from '@linagora/twake-mui'

const fillParent = {
  position: 'absolute',
  inset: 0,
  alignItems: 'center',
  m: 0
}

/** Loader of a page or of a section. `middle` centers it in its parent */
export const Spinner = ({ middle = false }) => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      m: 1,
      ...(middle && fillParent)
    }}
  >
    <CircularProgress size={80} />
  </Box>
)

export default Spinner
