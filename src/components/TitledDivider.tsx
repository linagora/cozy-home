import React from 'react'

import { Divider, Typography } from '@linagora/twake-mui'

interface TitledDividerProps {
  className?: string
  children?: React.ReactNode
}

/** Horizontal line starting with a title */
export const TitledDivider = ({
  className,
  children
}: TitledDividerProps): JSX.Element => (
  <Divider className={className}>
    {children && (
      <Typography variant="subtitle2" color="text.secondary">
        {children}
      </Typography>
    )}
  </Divider>
)
