import {
  CalendarApp,
  Chat,
  CheckSquare,
  Drive,
  LinkOut,
  Mail,
  Mosaic,
  Note,
  Plus,
  Videos
} from '@linagora/twake-icons'

import type { WidgetSize } from '@linagora/twake-mui'

export interface HomeWidget {
  id: string
  icon: React.ElementType
  size: WidgetSize
}

/**
 * The widgets Home can show, in their default order. Each one belongs to an
 * application, that will later provide its content.
 * Sizes are in columns of the board (span) and px (height).
 */
export const WIDGETS: HomeWidget[] = [
  {
    id: 'upcoming',
    icon: CalendarApp,
    size: { span: 2, height: 310 }
  },
  {
    id: 'meetings',
    icon: Videos,
    size: { span: 1, height: 230 }
  },
  {
    id: 'notes',
    icon: Note,
    size: { span: 1, height: 230 }
  },
  {
    id: 'space',
    icon: Mosaic,
    size: { span: 2, height: 230 }
  },
  {
    id: 'quickCreate',
    icon: Plus,
    size: { span: 2, height: 220 }
  },
  {
    id: 'drive',
    icon: Drive,
    size: { span: 2, height: 280 }
  },
  {
    id: 'shortcuts',
    icon: LinkOut,
    size: { span: 2, height: 140 }
  },
  {
    id: 'messages',
    icon: Chat,
    size: { span: 2, height: 300 }
  },
  {
    id: 'emails',
    icon: Mail,
    size: { span: 2, height: 280 }
  },
  {
    id: 'tasks',
    icon: CheckSquare,
    size: { span: 2, height: 250 }
  }
]
