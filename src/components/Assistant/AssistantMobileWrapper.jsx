import cx from 'classnames'
import React from 'react'

import { getFlagshipMetadata } from 'cozy-device-helper'
import { AssistantMobile } from 'cozy-search'
import { useCozyTheme } from 'cozy-ui-plus/dist/providers/CozyTheme'

import styles from './assistant.styl'

export const AssistantMobileWrapper = () => {
  const { type } = useCozyTheme()

  return (
    <div
      className={cx('home-mobile-assistant u-dn', {
        ['home-mobile-assistant--immersive']: getFlagshipMetadata().immersive
      })}
    >
      <AssistantMobile
        componentsProps={{
          SearchBar: {
            className: styles[`search-bar-background--${type}`]
          }
        }}
      />
    </div>
  )
}

export default AssistantMobileWrapper
