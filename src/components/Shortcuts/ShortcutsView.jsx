import cx from 'classnames'
import React from 'react'

import { ShortcutLink } from '@/components/ShortcutLink'
import { TitledDivider } from '@/components/TitledDivider'

export const ShortcutsView = ({ shortcutsDirectories }) => {
  return !shortcutsDirectories ? null : (
    <>
      {shortcutsDirectories.map(directory => (
        <div
          key={directory.name}
          className="shortcuts-list-wrapper u-m-auto u-w-100"
        >
          <TitledDivider className="u-mv-0">{directory.name}</TitledDivider>
          <div
            className={cx(
              'shortcuts-list shortcuts-list--gutter u-w-100 u-mh-auto u-mv-3 u-mv-2-t u-flex-justify-center'
            )}
          >
            {directory.items.map(shortcut => (
              <ShortcutLink key={shortcut.name} file={shortcut} />
            ))}
          </div>
        </div>
      ))}
    </>
  )
}
