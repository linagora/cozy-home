import React, { useState } from 'react'

import { Icon, CrossCircleOutline, PhoneUpload } from '@linagora/twake-icons'
import {
  CircularProgress,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText
} from '@linagora/twake-mui'
import { useClient, generateWebLink } from 'cozy-client'
import { isFlagshipApp } from 'cozy-device-helper'
import { useWebviewIntent } from 'cozy-intent'
import AppLinker from 'cozy-ui-plus/dist/AppLinker'
import { useI18n } from 'twake-i18n'

import ConfirmStopBackupDialog from '@/components/BackupNotification/ConfirmStopBackupDialog'
import { useBackupData } from '@/components/BackupNotification/useBackupData'
import styles from '@/styles/backupNotification.styl'

const BackupNotification = () => {
  const client = useClient()
  const { t } = useI18n()
  const [isConfirmStopBackupDialogOpen, setIsConfirmStopBackupDialogOpen] =
    useState(false)

  const webviewIntent = useWebviewIntent()
  const { backupInfo } = useBackupData()

  if (
    !isFlagshipApp() ||
    !backupInfo ||
    backupInfo.currentBackup.status !== 'running'
  ) {
    return null
  }

  const {
    currentBackup: { mediasToBackupCount, totalMediasToBackupCount }
  } = backupInfo

  const backupProgressPercentage =
    ((totalMediasToBackupCount - mediasToBackupCount) * 100) /
    totalMediasToBackupCount

  const onStop = async () => {
    await webviewIntent.call('stopBackup')
    setIsConfirmStopBackupDialogOpen(false)
  }

  const cozyURL = new URL(client.getStackClient().uri)
  const app = 'photos'
  const nativePath = '/backup'
  const { subdomain: subDomainType } = client.getInstanceOptions()

  return (
    <div>
      <AppLinker
        app={{ slug: app }}
        nativePath={nativePath}
        href={generateWebLink({
          pathname: '/',
          cozyUrl: cozyURL.origin,
          slug: app,
          hash: nativePath,
          subDomainType
        })}
      >
        {({ onClick, href }) => (
          <div className={styles['backup-notification-wrapper']}>
            <ListItem
              component="div"
              disablePadding
              secondaryAction={
                <IconButton
                  edge="end"
                  aria-label={t('backup.confirmStopBackupModal.stop')}
                  onClick={() => setIsConfirmStopBackupDialogOpen(true)}
                >
                  <Icon icon={CrossCircleOutline} size={16} />
                </IconButton>
              }
            >
              <ListItemButton component="a" onClick={onClick} href={href}>
                <ListItemIcon className="u-pos-relative">
                  <Icon icon={PhoneUpload} size={12} />
                  <CircularProgress
                    variant="determinate"
                    value={backupProgressPercentage}
                    size={32}
                    className="u-pos-absolute"
                  />
                  <CircularProgress
                    variant="determinate"
                    value={100}
                    size={32}
                    className="u-pos-absolute"
                    classes={{
                      svg: styles['backup-circular-progress-background']
                    }}
                  />
                </ListItemIcon>
                <ListItemText
                  primary={t('backup.backupInProgress')}
                  secondary={`${
                    totalMediasToBackupCount - mediasToBackupCount
                  } / ${totalMediasToBackupCount}`}
                />
              </ListItemButton>
            </ListItem>
          </div>
        )}
      </AppLinker>
      {isConfirmStopBackupDialogOpen && (
        <ConfirmStopBackupDialog
          onClose={() => setIsConfirmStopBackupDialogOpen(false)}
          onStop={onStop}
        />
      )}
    </div>
  )
}

export default BackupNotification
