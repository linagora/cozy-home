// Temporary, see twake-ui-local.js: types of the widget components that the
// installed @linagora/twake-mui does not have yet. Only what Home uses: the
// types of the local twake-ui bring in a second copy of the React types.
import type { ReactNode } from 'react'

declare module '@linagora/twake-mui' {
  export interface WidgetSize {
    span: 1 | 2 | 3 | 4
    height: number
  }

  export const Widget: (props: {
    title: ReactNode
    icon?: ReactNode
    size?: WidgetSize
    onSizeChange?: (size: WidgetSize) => void
    onResizeEnd?: (size: WidgetSize) => void
    onRemove?: () => void
    options?: ReactNode
    children?: ReactNode
  }) => JSX.Element

  export const WidgetBoard: (props: {
    order: string[]
    onOrderChange: (order: string[]) => void
    renderWidget: (id: string) => ReactNode
  }) => JSX.Element

  export const WidgetMoveOption: () => JSX.Element
  export const WidgetRemoveOption: () => JSX.Element | null
}
