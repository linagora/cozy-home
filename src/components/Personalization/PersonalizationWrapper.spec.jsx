import { act, fireEvent, render, screen } from '@testing-library/react'
import React from 'react'

import { PersonalizationWrapper } from './PersonalizationWrapper'

import AppLike from '@/test/AppLike'

jest.mock('./PersonalizationModal', () => ({
  PersonalizationModal: ({ onClose, onManageWidgets }) => (
    <>
      <button type="button" onClick={onClose}>
        Close panel
      </button>
      <button type="button" onClick={onManageWidgets}>
        Manage widgets
      </button>
    </>
  )
}))
jest.mock('@/components/Widgets/WidgetsProvider', () => ({
  useWidgets: () => ({ openGallery: mockOpenGallery })
}))
const mockOpenGallery = jest.fn()
jest.mock('@linagora/twake-mui', () => ({
  ...jest.requireActual('@linagora/twake-mui'),
  useBreakpoints: () => ({ isMobile: false })
}))

const setup = () =>
  render(
    <AppLike>
      <PersonalizationWrapper />
    </AppLike>
  )

const panel = () => screen.queryByRole('dialog', { name: 'Personalization' })

// Mimics a user click: ClickAwayListener listens to the document click
const userClick = element => {
  fireEvent.mouseDown(element)
  fireEvent.mouseUp(element)
  fireEvent.click(element)
}

describe('PersonalizationWrapper', () => {
  beforeEach(() => jest.useFakeTimers())
  afterEach(() => jest.useRealTimers())

  const flush = () =>
    act(() => {
      jest.runAllTimers()
    })

  it('gives the pen button an accessible name', () => {
    setup()
    expect(
      screen.getByRole('button', { name: 'Personalize' })
    ).toBeInTheDocument()
  })

  it('closes the panel when the pen button is clicked again', () => {
    setup()
    const pen = screen.getByRole('button', { name: 'Personalize' })

    userClick(pen)
    flush()
    expect(panel()).toBeInTheDocument()

    userClick(pen)
    flush()
    expect(panel()).not.toBeInTheDocument()
  })

  it('closes the panel when clicking elsewhere', () => {
    setup()
    userClick(screen.getByRole('button', { name: 'Personalize' }))
    flush()
    expect(panel()).toBeInTheDocument()

    userClick(document.body)
    flush()
    expect(panel()).not.toBeInTheDocument()
  })

  it('closes the panel with Escape and gives the focus back to the pen', () => {
    setup()
    const pen = screen.getByRole('button', { name: 'Personalize' })
    userClick(pen)
    flush()
    expect(panel()).toBeInTheDocument()

    fireEvent.keyDown(document.activeElement || document.body, {
      key: 'Escape'
    })
    flush()
    expect(panel()).not.toBeInTheDocument()
    expect(pen).toHaveFocus()
  })

  it('closes the panel to open the widgets gallery', () => {
    setup()
    userClick(screen.getByRole('button', { name: 'Personalize' }))
    flush()

    userClick(screen.getByRole('button', { name: 'Manage widgets' }))
    flush()
    expect(mockOpenGallery).toHaveBeenCalled()
    expect(panel()).not.toBeInTheDocument()
  })
})
