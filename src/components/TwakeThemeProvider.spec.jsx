import { render } from '@testing-library/react'
import React from 'react'

import { TwakeThemeProvider } from './TwakeThemeProvider'

const mockApplyColorScheme = jest.fn()
const mockUseCozyTheme = jest.fn()

jest.mock('@linagora/twake-mui', () => ({
  ...jest.requireActual('@linagora/twake-mui'),
  useApplyColorScheme: () => mockApplyColorScheme
}))
jest.mock('cozy-ui-plus/dist/providers/CozyTheme', () => ({
  useCozyTheme: () => mockUseCozyTheme()
}))

describe('TwakeThemeProvider', () => {
  it.each([
    ['light', 'light'],
    ['dark', 'dark'],
    ['contrast', 'contrast'],
    ['unknown', 'light']
  ])('applies the %s theme of Cozy as %s', (type, scheme) => {
    mockUseCozyTheme.mockReturnValue({ type })

    render(<TwakeThemeProvider />)

    expect(mockApplyColorScheme).toHaveBeenLastCalledWith(scheme)
  })
})
