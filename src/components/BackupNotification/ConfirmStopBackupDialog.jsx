import React from 'react'

import { Button, ConfirmDialog, Typography } from '@linagora/twake-mui'
import { useI18n } from 'twake-i18n'

const ConfirmStopBackupDialog = ({ onClose, onStop }) => {
  const { t } = useI18n()

  return (
    <ConfirmDialog
      open
      onClose={onClose}
      title={t('backup.confirmStopBackupModal.title')}
      componentsProps={{ dialogTitle: { className: 'u-pv-1-half' } }}
      content={
        <Typography variant="body1">
          {t('backup.confirmStopBackupModal.description')}
        </Typography>
      }
      actions={
        <>
          <Button variant="secondary" onClick={onClose}>
            {t('backup.confirmStopBackupModal.cancel')}
          </Button>
          <Button onClick={onStop}>
            {t('backup.confirmStopBackupModal.stop')}
          </Button>
        </>
      }
    />
  )
}

export default ConfirmStopBackupDialog
