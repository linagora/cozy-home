import React from 'react'

import { Avatar, Typography } from '@linagora/twake-mui'
import { useClient } from 'cozy-client'
import flag from 'cozy-flags'

import { useInstanceSettings } from '@/hooks/useInstanceSettings'

const titleStyle = theme => ({
  lineHeight: '28px',
  letterSpacing: 0.35,
  color: 'rgba(28, 27, 31, 1)',
  ...theme.applyStyles('dark', { color: 'rgba(255, 255, 255, 1)' })
})

export const HeroHeader = () => {
  const client = useClient()
  const rootURL = client.getStackClient().uri

  const { instanceSettings } = useInstanceSettings(client)
  const publicName = instanceSettings?.['public_name'] || '\u00A0'

  const displayName = flag('home.display-url-in-hero-header')
    ? new URL(rootURL).host
    : publicName

  return (
    <header className="hero-header u-pos-relative u-flex u-flex-column u-flex-justify-center u-flex-items-center u-flex-shrink-0 u-bxz">
      <Avatar
        className="u-mb-half"
        size="xl"
        src={`${rootURL}/public/avatar?fallback=initials`}
      />
      <Typography
        variant="h3"
        className="u-ta-center u-mv-0 u-mh-1"
        sx={titleStyle}
      >
        {displayName}
      </Typography>
    </header>
  )
}

export default HeroHeader
