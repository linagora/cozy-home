import { Trash } from '@linagora/twake-icons'
import { makeAction } from '@linagora/twake-mui'

export const deleteShortcut = ({ file, client, t }) => {
  const label = t('shortcut.delete')

  return makeAction({
    name: 'DeleteShortcut',
    icon: Trash,
    label,
    action: () => {
      client.collection('io.cozy.files').deleteFilePermanently(file._id)
    }
  })
}
