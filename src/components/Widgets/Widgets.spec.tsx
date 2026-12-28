import { RenderResult, render, screen } from '@testing-library/react'
import React from 'react'

import { ThemeProvider, theme } from '@linagora/twake-mui'
import { I18n } from 'twake-i18n'

import { Widgets } from './Widgets'
import { WidgetsProvider } from './WidgetsProvider'

import en from '@/locales/en.json'

const setup = (): RenderResult =>
  render(
    <I18n lang="en" dictRequire={() => en}>
      <ThemeProvider theme={theme}>
        <WidgetsProvider>
          <Widgets />
        </WidgetsProvider>
      </ThemeProvider>
    </I18n>
  )

const widget = (name: string): HTMLElement | null =>
  screen.queryByRole('region', { name })

describe('Widgets', () => {
  it('shows every built-in widget', () => {
    setup()

    expect(screen.getAllByRole('region')).toHaveLength(10)
    expect(widget('Upcoming events')).toBeInTheDocument()
  })
})
