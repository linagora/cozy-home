import React, { useState } from 'react'

import { Icon, Lightbulb } from '@linagora/twake-icons'
import { Alert, Button, Snackbar } from '@linagora/twake-mui'
import { useSettings } from 'cozy-client'
import { isFlagshipApp } from 'cozy-device-helper'
import { useWebviewIntent } from 'cozy-intent'
import { useI18n } from 'twake-i18n'

import useIncrementDefaultRedirectionViewCount from './useIncrementDefaultRedirectionViewCount'
import {
  HOME_DEFAULT_REDIRECTION,
  useShouldShowDefaultRedirectionSnackbar
} from './useShouldShowDefaultRedirectionSnackbar'

const snackbarStyle = theme => ({
  marginBottom: 'var(--flagship-bottom-height, 0)',
  [theme.breakpoints.down('sm')]: {
    bottom: 90
  }
})

const DefaultAppSnackbar = () => {
  const { t } = useI18n()
  const [isOpen, setIsOpen] = useState(true)

  const webviewIntent = useWebviewIntent()

  const { save: saveHome } = useSettings('home', [
    'default_redirection_snackbar_disabled'
  ])

  const { save: saveGlobal } = useSettings('instance', ['default_redirection'])

  useIncrementDefaultRedirectionViewCount()

  const showDefaultAppSnackbar = useShouldShowDefaultRedirectionSnackbar(isOpen)

  const onRefuse = () => {
    setIsOpen(false)
    saveHome({
      default_redirection_snackbar_disabled: true
    })
  }

  const onAccept = () => {
    setIsOpen(false)
    saveHome({
      default_redirection_snackbar_disabled: true
    })
    saveGlobal({
      default_redirection: HOME_DEFAULT_REDIRECTION
    })
    if (isFlagshipApp()) {
      webviewIntent.call('setDefaultRedirection', HOME_DEFAULT_REDIRECTION)
    }
  }

  return (
    <Snackbar
      open={showDefaultAppSnackbar}
      sx={snackbarStyle}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert
        icon={<Icon icon={Lightbulb} />}
        severity="primary"
        variant="filled"
      >
        {t('defaultRedirection.snackbar.description')}
        <div className="u-ml-auto">
          <Button
            variant="text"
            color="inherit"
            size="small"
            onClick={onRefuse}
          >
            {t('defaultRedirection.snackbar.refuse')}
          </Button>
          <Button
            variant="text"
            color="inherit"
            size="small"
            onClick={onAccept}
          >
            {t('defaultRedirection.snackbar.accept')}
          </Button>
        </div>
      </Alert>
    </Snackbar>
  )
}

export default DefaultAppSnackbar
