import { Pen } from '@linagora/twake-icons'
import { makeAction } from '@linagora/twake-mui'

export const editShortcut = ({ showEditModal, t }) => {
  const label = t('shortcut.edit')

  return makeAction({
    name: 'EditShortcut',
    icon: Pen,
    label,
    action: () => {
      showEditModal()
    }
  })
}
