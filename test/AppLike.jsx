import PropTypes from 'prop-types'
import React from 'react'
import { Provider as ReduxProvider } from 'react-redux'
import { createStore } from 'redux'

import { CozyProvider } from 'cozy-client'
import { createMockClient } from 'cozy-client/dist/mock'
import SharingContext from 'cozy-sharing/dist/context'
import I18n from 'twake-i18n'

import enLocale from '../src/locales/en.json'

import { BackupDataProvider } from '@/components/BackupNotification/useBackupData'
import { CozyLibsProviders } from '@/components/CozyLibsProviders'
import { TwakeThemeProvider } from '@/components/TwakeThemeProvider'

const fakeDefaultReduxState = {
  apps: [{ slug: 'drive', links: { related: '' } }],
  konnectors: {}
}
const reduxStore = createStore(() => fakeDefaultReduxState)

const defaultClient = createMockClient({
  clientOptions: { uri: 'https://claude.mycozy.cloud' }
})
defaultClient.ensureStore()

const mockSharingContextValue = {
  refresh: jest.fn(),
  hasWriteAccess: jest.fn(),
  getRecipients: jest.fn().mockReturnValue([]),
  getDocumentPermissions: jest.fn(),
  isOwner: jest.fn(),
  allLoaded: jest.fn(),
  hasSharedParent: jest.fn(),
  getSharingLink: jest.fn()
}

class AppLike extends React.Component {
  constructor(props, context) {
    super(props, context)
  }

  getChildContext() {
    return {
      store: this.props.store
    }
  }

  render() {
    return (
      <CozyProvider client={this.props.client || defaultClient}>
        <CozyLibsProviders>
          <SharingContext.Provider value={mockSharingContextValue}>
            <ReduxProvider store={this.props.store || defaultClient.store}>
              <I18n dictRequire={() => enLocale} lang="en">
                <TwakeThemeProvider>
                  <BackupDataProvider>{this.props.children}</BackupDataProvider>
                </TwakeThemeProvider>
              </I18n>
            </ReduxProvider>
          </SharingContext.Provider>
        </CozyLibsProviders>
      </CozyProvider>
    )
  }
}

AppLike.childContextTypes = {
  store: PropTypes.object.isRequired
}

AppLike.defaultProps = {
  store: reduxStore
}

export default AppLike
