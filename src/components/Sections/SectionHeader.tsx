import cx from 'classnames'
import React from 'react'

import { Dots, Icon } from '@linagora/twake-icons'
import {
  ActionsMenu,
  Button,
  useBreakpoints,
  type ActionDocument
} from '@linagora/twake-mui'
import { useI18n } from 'twake-i18n'

import { actions } from '@/components/Sections/SectionActions'
import {
  GroupMode,
  SectionHeaderProps
} from '@/components/Sections/SectionsTypes'
import { computeGroupMode } from '@/components/Sections/utils'
import { TitledDivider } from '@/components/TitledDivider'

export const SectionHeader = ({
  section,
  anchorRef,
  toggleMenu,
  menuState
}: SectionHeaderProps): JSX.Element | null => {
  const { isMobile } = useBreakpoints()
  const isGroupMode =
    (section && computeGroupMode(isMobile, section)) === GroupMode.GROUPED
  const isCategory = section?.type === 'category'
  const { t } = useI18n()
  return (
    <>
      <div className="u-flex u-w-100 u-flex-justify-between u-flex-items-center">
        {isGroupMode ? (
          isCategory ? (
            <div className="u-ellipsis">{t(`category.${section.name}`)}</div>
          ) : (
            <div className="u-ellipsis u-mr-half">{section?.name}</div>
          )
        ) : (
          <TitledDivider className="u-mv-0 u-flex-grow-1">
            {section?.name}
          </TitledDivider>
        )}

        {!isCategory && section && (
          <Button
            className={cx({
              ['u-p-1']: !isGroupMode,
              ['u-p-0']: isGroupMode,
              ['u-h-auto']: isGroupMode
            })}
            onClick={toggleMenu}
            ref={anchorRef}
            variant="text"
          >
            <Icon icon={Dots} color="var(--secondaryColor)" />
          </Button>
        )}
      </div>

      {section && (
        <>
          <ActionsMenu
            actions={actions}
            anchorOrigin={{
              horizontal: 'right',
              vertical: 'bottom'
            }}
            autoClose
            docs={[section as unknown as ActionDocument]}
            onClose={toggleMenu}
            open={menuState}
            ref={anchorRef}
          />
        </>
      )}
    </>
  )
}
