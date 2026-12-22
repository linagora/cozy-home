import React from 'react'

import { Icon } from '@linagora/twake-icons'
import { Button, Stack, Typography } from '@linagora/twake-mui'
import { useI18n } from 'twake-i18n'

import EmptyIcon from '@/assets/icons/color/default.svg'

const reload = () => {
  window.location.reload()
}

export const Failure = ({ errorType }) => {
  const { t } = useI18n()

  return (
    <Stack
      spacing={2}
      className="failure-wrapper u-flex u-flex-column u-flex-items-center u-ph-1"
    >
      <Icon icon={EmptyIcon} size={64} className="u-mb-1" />

      <Typography
        className="u-ta-center u-primaryContrastTextColor u-mb-1"
        variant="h3"
        component="h1"
      >
        {t(`error.${errorType}`)}
      </Typography>

      <Button onClick={reload}>{t('error.button.reload')}</Button>
    </Stack>
  )
}

export default Failure
