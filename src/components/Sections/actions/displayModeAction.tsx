import React from 'react'

import { Icon, ListMin, MosaicMin } from '@linagora/twake-icons'
import {
  ActionsMenuItem,
  ListItemIcon,
  ListItemText,
  Radio,
  useBreakpoints,
  type Action as ActionObject,
  type ActionComponentProps
} from '@linagora/twake-mui'
import { useSettings } from 'cozy-client'
import { useI18n } from 'twake-i18n'

import {
  DisplayMode,
  SectionViewProps
} from '@/components/Sections/SectionsTypes'
import {
  computeDisplayMode,
  handleSectionAction
} from '@/components/Sections/utils'

export const displayModeAction =
  (actionLabel: DisplayMode): (() => ActionObject) =>
  () => ({
    name: `sectionAction_${actionLabel}`,
    Component: React.forwardRef<HTMLElement, ActionComponentProps>(
      function SectionActionComponent(props: ActionComponentProps, ref) {
        const { isMobile } = useBreakpoints()
        const { values, save } = useSettings('home', ['shortcutsLayout'])
        const section = props
          .docs?.[0] as unknown as SectionViewProps['section']
        const currentDisplayMode = computeDisplayMode(isMobile, section)
        const handleClick = (): void =>
          handleSectionAction(section, isMobile, actionLabel, values, save)
        const { t } = useI18n()
        const isActive = actionLabel === currentDisplayMode

        return (
          <ActionsMenuItem
            {...props}
            ref={ref}
            onClick={handleClick}
            className="u-miw-auto u-w-auto"
          >
            <ListItemIcon>
              <Icon
                icon={actionLabel === DisplayMode.COMPACT ? MosaicMin : ListMin}
              />
            </ListItemIcon>

            <ListItemText
              className="u-mr-half"
              primary={t(`sections.label_${actionLabel}`)}
            />

            <Radio checked={isActive} />
          </ActionsMenuItem>
        )
      }
    )
  })
