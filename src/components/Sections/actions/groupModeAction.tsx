import React from 'react'
import { useNavigate } from 'react-router-dom'

import {
  ActionsMenuItem,
  ListItemText,
  Switch,
  useBreakpoints,
  type Action as ActionObject,
  type ActionComponentProps
} from '@linagora/twake-mui'
import { useSettings } from 'cozy-client'
import { useI18n } from 'twake-i18n'

import {
  GroupMode,
  SectionViewProps
} from '@/components/Sections/SectionsTypes'
import {
  computeGroupMode,
  handleSectionAction
} from '@/components/Sections/utils'

export const groupModeAction = (): (() => ActionObject) => () => ({
  name: `sectionAction_group`,
  Component: React.forwardRef<HTMLElement, ActionComponentProps>(
    function SectionActionComponent(props: ActionComponentProps, ref) {
      const navigate = useNavigate()
      const { t } = useI18n()
      const { isMobile } = useBreakpoints()
      const { values, save } = useSettings('home', ['shortcutsLayout'])
      const section = props.docs?.[0] as unknown as SectionViewProps['section']
      const currentGroupMode = computeGroupMode(isMobile, section)
      const handleClick = (): void => {
        handleSectionAction(
          section,
          isMobile,
          currentGroupMode === GroupMode.GROUPED
            ? GroupMode.DEFAULT
            : GroupMode.GROUPED,
          values,
          save
        )
        if (currentGroupMode === GroupMode.GROUPED) {
          navigate('/connected')
        }
      }

      return (
        <ActionsMenuItem {...props} ref={ref} onClick={handleClick}>
          <ListItemText
            className="u-mr-half"
            primary={t(`sections.label_grouped`)}
          />
          <Switch
            checked={currentGroupMode === GroupMode.GROUPED}
            color="primary"
          />
        </ActionsMenuItem>
      )
    }
  )
})
