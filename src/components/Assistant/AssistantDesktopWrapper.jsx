import React from 'react'

import flag from 'cozy-flags'
import { AssistantDesktop } from 'cozy-search'
import CozyTheme, { useCozyTheme } from 'cozy-ui-plus/dist/providers/CozyTheme'

import styles from './assistant.styl'

export const AssistantDesktopWrapper = () => {
  const { type } = useCozyTheme()
  const isStackSearchEnabled = flag('cozy.search.stack.enabled')

  return (
    <CozyTheme>
      <div className="app-list-wrapper u-mh-auto u-mb-3">
        <AssistantDesktop
          searchOptions={{ stackSearch: isStackSearchEnabled }}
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
    </CozyTheme>
  )
}

export default AssistantDesktopWrapper
