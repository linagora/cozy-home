import React from 'react'

import AlertProvider from 'cozy-ui/transpiled/react/providers/Alert'
import { BreakpointsProvider } from 'cozy-ui/transpiled/react/providers/Breakpoints'
import CozyTheme from 'cozy-ui-plus/dist/providers/CozyTheme'

/**
 * The cozy-ui providers that the Cozy libraries still need. The components of
 * Home use @linagora/twake-mui: delete this file once the libraries do too.
 *
 * - BreakpointsProvider: their `useBreakpoints` throws without it
 * - CozyTheme: their components, and SquareAppIcon, AppIcon and AppLinker of
 *   cozy-ui-plus, crash without the cozy-ui theme. It also reads the color
 *   scheme of the instance, that the twake theme follows
 * - AlertProvider: their `useAlert` throws without it
 */
export const CozyLibsProviders = ({ children }) => (
  <BreakpointsProvider>
    <CozyTheme>
      <AlertProvider>{children}</AlertProvider>
    </CozyTheme>
  </BreakpointsProvider>
)
