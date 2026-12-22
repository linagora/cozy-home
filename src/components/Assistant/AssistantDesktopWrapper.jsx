import React from 'react'

import { AssistantDesktop } from 'cozy-search'
import { useCozyTheme } from 'cozy-ui-plus/dist/providers/CozyTheme'

import styles from './assistant.styl'

export const AssistantDesktopWrapper = () => {
  const { type } = useCozyTheme()

  return (
    <div className="app-list-wrapper u-mh-auto u-mb-3">
      <AssistantDesktop
        componentsProps={{
          SearchBarDesktop: {
            size: 'medium',
            className: styles[`search-bar-background--${type}`],
            hasHalfBorderRadius: true,
            disabledHover: true
          }
        }}
      />
    </div>
  )
}

export default AssistantDesktopWrapper
