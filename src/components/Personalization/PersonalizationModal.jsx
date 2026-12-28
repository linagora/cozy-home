import cx from 'classnames'
import React from 'react'

import { Icon, Cross, Mosaic } from '@linagora/twake-icons'
import { Button, IconButton } from '@linagora/twake-mui'
import { useClient } from 'cozy-client'
import flag from 'cozy-flags'
import { useI18n } from 'twake-i18n'

import styles from './Personalization.styl'
import { ThemeSwitcher } from './ThemeSwitcher'
import Wallpaper from './Wallpaper'

export const PersonalizationModal = ({
  isAnimationComplete = false,
  showCloseButton = false,
  onClose = undefined,
  onManageWidgets = undefined
}) => {
  const client = useClient()
  const { t } = useI18n()
  const headerSwitcherClassname = showCloseButton
    ? styles['personalize-header-switcher']
    : undefined
  const headerClassname = cx(
    styles['personalize-modal-title'],
    'u-flex u-flex-row u-flex-items-center u-flex-justify-end u-m-1'
  )

  return (
    <div className="u-w-100 u-h-100 u-flex u-flex-column u-flex-items-center u-flex-items-end-t u-flex-items-end-t u-flex-items-end-s u-flex-justify-start u-pos-relative">
      <div className="u-w-100 u-flex u-flex-justify-end">
        <div className={headerClassname}>
          <div className={headerSwitcherClassname}>
            <ThemeSwitcher isAnimationComplete={isAnimationComplete} />
          </div>
          {showCloseButton && (
            <IconButton
              className="u-ml-half"
              onClick={onClose}
              aria-label={t('wallpaper.close_dialog')}
              size="small"
            >
              <Icon icon={Cross} size={16} />
            </IconButton>
          )}
        </div>
      </div>

      <div className={styles['personalize-wallpapers']}>
        <Wallpaper client={client} />
      </div>

      {flag('home.widgets.enabled') && onManageWidgets && (
        <div className="u-w-100 u-ph-1 u-pt-half u-pb-1 u-bxz">
          <Button
            fullWidth
            variant="text"
            // A tinted pill, readable on the light and dark panel
            sx={theme => ({
              color: theme.vars.palette.text.primary,
              backgroundColor: theme.alpha(
                theme.vars.palette.primary.main,
                0.14
              ),
              '&:hover': {
                backgroundColor: theme.alpha(
                  theme.vars.palette.primary.main,
                  0.22
                )
              }
            })}
            startIcon={<Icon icon={Mosaic} />}
            onClick={onManageWidgets}
          >
            {t('widgets.manage')}
          </Button>
        </div>
      )}
    </div>
  )
}
