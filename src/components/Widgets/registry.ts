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

export type WidgetCategory =
  'all' | 'calendar' | 'communication' | 'productivity' | 'organization'

export interface HomeWidget {
  id: string
  icon: React.ElementType
  category: Exclude<WidgetCategory, 'all'>
  size: WidgetSize
}

export const CATEGORIES: WidgetCategory[] = [
  'all',
  'calendar',
  'communication',
  'productivity',
  'organization'
]

/**
 * The widgets Home can show, in the order of the gallery. Each one belongs to an
 * application, that will later provide its content.
 * Sizes are in columns of the board (span) and px (height).
 */
export const WIDGETS: HomeWidget[] = [
  {
    id: 'upcoming',
    icon: CalendarApp,
    category: 'calendar',
    size: { span: 2, height: 310 }
  },
  {
    id: 'meetings',
    icon: Videos,
    category: 'calendar',
    size: { span: 1, height: 230 }
  },
  {
    id: 'notes',
    icon: Note,
    category: 'productivity',
    size: { span: 1, height: 230 }
  },
  {
    id: 'space',
    icon: Mosaic,
    category: 'organization',
    size: { span: 2, height: 230 }
  },
  {
    id: 'quickCreate',
    icon: Plus,
    category: 'productivity',
    size: { span: 2, height: 220 }
  },
  {
    id: 'drive',
    icon: Drive,
    category: 'productivity',
    size: { span: 2, height: 280 }
  },
  {
    id: 'shortcuts',
    icon: LinkOut,
    category: 'organization',
    size: { span: 2, height: 140 }
  },
  {
    id: 'messages',
    icon: Chat,
    category: 'communication',
    size: { span: 2, height: 300 }
  },
  {
    id: 'emails',
    icon: Mail,
    category: 'communication',
    size: { span: 2, height: 280 }
  },
  {
    id: 'tasks',
    icon: CheckSquare,
    category: 'productivity',
    size: { span: 2, height: 250 }
  }
]
