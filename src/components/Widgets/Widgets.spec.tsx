import { RenderResult, fireEvent, render, screen } from '@testing-library/react'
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

const openGallery = (): boolean =>
  fireEvent.click(screen.getByRole('button', { name: 'Manage widgets' }))
const click = (name: string): boolean =>
  fireEvent.click(screen.getByRole('button', { name }))

describe('Widgets', () => {
  it('has no widget by default', () => {
    setup()

    expect(screen.queryAllByRole('region')).toHaveLength(0)
  })

  it('adds and removes a widget from the gallery', () => {
    setup()

    openGallery()
    click('Add Drive to Home')
    click('Close')
    expect(widget('Drive')).toBeInTheDocument()

    openGallery()
    click('Remove Drive from Home')
    click('Close')
    expect(widget('Drive')).not.toBeInTheDocument()
  })

  it('filters the gallery by category and search', () => {
    setup()
    openGallery()
    const cards = (): HTMLElement[] =>
      screen.queryAllByRole('button', { name: /to Home$/ })
    expect(cards()).toHaveLength(10)

    click('Calendar')
    expect(cards()).toHaveLength(2)

    fireEvent.change(screen.getByRole('textbox', { name: 'Search widgets' }), {
      target: { value: 'join' }
    })
    expect(cards()).toHaveLength(1)
  })
})
