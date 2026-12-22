import React, { useEffect } from 'react'

import {
  AlertProvider,
  ThemeProvider,
  theme,
  useApplyColorScheme
} from '@linagora/twake-mui'
import { useCozyTheme } from 'cozy-ui-plus/dist/providers/CozyTheme'

const appTheme = {
  ...theme,
  components: {
    ...theme.components,
    // Without server rendering, useBreakpoints can be right on the first render
    MuiUseMediaQuery: { defaultProps: { noSsr: true } }
  }
}

// MUI keeps the mode it started with: follow the theme chosen in the Cozy
// settings, which CozyTheme reads
const ColorSchemeSync = ({ scheme }) => {
  const applyColorScheme = useApplyColorScheme()

  useEffect(() => {
    applyColorScheme(scheme)
  }, [applyColorScheme, scheme])

  return null
}

// TwakeMuiThemeProvider is not used: its CssBaseline restyles the whole page,
// which the screens of the cozy libraries, styled by cozy-ui, are drawn on
export const TwakeThemeProvider = ({ children }) => {
  const { type } = useCozyTheme()
  // cozy-ui returns as is what localStorage holds: only pass on a known scheme
  const scheme = ['light', 'dark', 'contrast'].includes(type) ? type : 'light'
  // High contrast is not a mode of its own, but a light scheme
  const mode = scheme === 'dark' ? 'dark' : 'light'

  return (
    <ThemeProvider theme={appTheme} defaultMode={mode}>
      <ColorSchemeSync scheme={scheme} />
      <AlertProvider>{children}</AlertProvider>
    </ThemeProvider>
  )
}
