import cx from 'classnames'
import React, { useState, useRef } from 'react'

import { Icon, Dots } from '@linagora/twake-icons'
import {
  ActionsMenu,
  IconButton,
  makeActions,
  useBreakpoints
} from '@linagora/twake-mui'
import { useClient } from 'cozy-client'
import { useI18n } from 'twake-i18n'

import ShortcutEditModal from './ShortcutEditModal'
import { deleteShortcut } from './actions/deleteShortcut'
import { editShortcut } from './actions/editShortcut'
import styles from './shortcut.styl'

const ShortcutActionsMenu = ({
  isMenuOpen,
  setIsMenuOpen,
  file,
  shortcutInfos
}) => {
  const client = useClient()
  const { t } = useI18n()
  const { isMobile } = useBreakpoints()
  const anchorRef = useRef(null)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  const actions = makeActions([editShortcut, deleteShortcut], {
    file,
    showEditModal: () => setIsEditModalOpen(true),
    client,
    t
  })

  return (
    <>
      {!isMobile && (
        <IconButton
          ref={anchorRef}
          size="small"
          aria-label={t('shortcut.actions')}
          aria-haspopup="menu"
          aria-expanded={isMenuOpen}
          className={cx(
            styles['shortcut-actions-menu'],
            isMenuOpen && styles['shortcut-actions-menu--visible']
          )}
          onClick={() => {
            setIsMenuOpen(true)
          }}
        >
          <Icon icon={Dots} rotate={90} />
        </IconButton>
      )}
      <>
        <ActionsMenu
          ref={anchorRef}
          open={isMenuOpen}
          actions={actions}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right'
          }}
          onClose={() => setIsMenuOpen(false)}
        />
        {isEditModalOpen && (
          <ShortcutEditModal
            file={file}
            shortcutInfos={shortcutInfos}
            onClose={() => setIsEditModalOpen(false)}
          />
        )}
      </>
    </>
  )
}

export default ShortcutActionsMenu
