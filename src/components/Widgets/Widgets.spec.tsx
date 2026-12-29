import {
  RenderResult,
  act,
  fireEvent,
  render,
  screen,
  waitFor
} from '@testing-library/react'
import React from 'react'

import { ThemeProvider, theme } from '@linagora/twake-mui'
import CozyClient, { CozyLink, CozyProvider } from 'cozy-client'
import flag from 'cozy-flags'
import { I18n } from 'twake-i18n'

import { Widgets } from './Widgets'
import { WidgetsProvider } from './WidgetsProvider'
import type { StoredWidget } from './useStoredWidgets'

import en from '@/locales/en.json'

jest.mock('cozy-flags')
jest.mock('cozy-logger', () => ({ __esModule: true, default: jest.fn() }))

interface Doc {
  _id: string
  _type: string
  _rev: string
  widgets: StoredWidget[]
}

// Stands for the stack: a real client keeps its store and the _rev up to date
const makeStack = (
  widgets?: StoredWidget[]
): { doc?: Doc; saves: number; fail: boolean; client: CozyClient } => {
  const stack = {
    doc: widgets && {
      _id: 'board',
      _type: 'io.cozy.home.widgets',
      _rev: '1',
      widgets
    },
    saves: 0,
    fail: false
  } as { doc?: Doc; saves: number; fail: boolean; client: CozyClient }

  const link = new CozyLink(
    async (operation: { mutationType?: string; document?: Doc }) => {
      await Promise.resolve()
      const { mutationType, document } = operation
      if (!mutationType) return { data: stack.doc ? [stack.doc] : [] }

      if (stack.fail) throw new Error('Failed to fetch')
      if (document?._rev !== stack.doc?._rev) throw new Error('Conflict')

      stack.saves++
      stack.doc = {
        ...(document as Doc),
        _id: 'board',
        _rev: String(Number(stack.doc?._rev ?? 0) + 1)
      }
      return { data: stack.doc }
    },
    () => undefined
  )
  stack.client = new CozyClient({ uri: 'http://cozy.localhost', links: [link] })
  stack.client.ensureStore()
  return stack
}

const stored = (id: string, span: 1 | 2 = 2): StoredWidget => ({
  id,
  type: 'built-in',
  size: { span, height: 280 }
})

const setup = async (stack = makeStack()): Promise<RenderResult> => {
  const result = render(
    <CozyProvider client={stack.client}>
      <I18n lang="en" dictRequire={() => en}>
        <ThemeProvider theme={theme}>
          <WidgetsProvider>
            <Widgets />
          </WidgetsProvider>
        </ThemeProvider>
      </I18n>
    </CozyProvider>
  )
  await screen.findByRole('button', { name: 'Manage widgets' })
  return result
}

const widget = (name: string): HTMLElement | null =>
  screen.queryByRole('region', { name })

const openGallery = (): boolean =>
  fireEvent.click(screen.getByRole('button', { name: 'Manage widgets' }))
const click = (name: string): boolean =>
  fireEvent.click(screen.getByRole('button', { name }))
// Lets the saves in progress end
const settle = (): Promise<void> =>
  act(async () => {
    await new Promise(resolve => setTimeout(resolve, 0))
  })

describe('Widgets', () => {
  beforeEach(() => {
    ;(flag as unknown as jest.Mock).mockImplementation(
      name => name === 'home.widgets.enabled'
    )
  })

  it('has no widget by default', async () => {
    await setup()

    expect(screen.queryAllByRole('region')).toHaveLength(0)
  })

  it('adds and removes a widget from the gallery', async () => {
    await setup()

    openGallery()
    click('Add Drive to Home')
    click('Close')
    expect(widget('Drive')).toBeInTheDocument()

    openGallery()
    click('Remove Drive from Home')
    click('Close')
    expect(widget('Drive')).not.toBeInTheDocument()
    await settle()
  })

  it('filters the gallery by category and search', async () => {
    await setup()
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

  it('shows the stored widgets, but those that Home does not know', async () => {
    await setup(makeStack([stored('emails'), stored('gone'), stored('drive')]))

    expect(screen.getAllByRole('region')).toHaveLength(2)
    expect(widget('Drive')).toBeInTheDocument()
  })

  it('stores the widgets in a single document, one save after the other', async () => {
    const stack = makeStack()
    await setup(stack)

    openGallery()
    click('Add Drive to Home')
    click('Add Recent notes to Home')
    click('Add Tasks to Home')
    click('Remove Recent notes from Home')

    await waitFor(() =>
      expect(stack.doc?.widgets).toEqual([
        { id: 'drive', type: 'built-in', size: { span: 2, height: 280 } },
        { id: 'tasks', type: 'built-in', size: { span: 2, height: 250 } }
      ])
    )
    expect(stack.saves).toBe(2)
    await settle()
    // Displayed from the store once saved
    click('Close')
    expect(screen.getAllByRole('region')).toHaveLength(2)
  })

  it('stores the size of a widget once it is resized', async () => {
    const stack = makeStack([stored('drive', 1), stored('gone')])
    await setup(stack)
    fireEvent.click(screen.getByRole('button', { name: 'More' }))
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Move' }))

    const root = widget('Drive') as HTMLElement
    Object.defineProperty(root, 'offsetWidth', { value: 247 })
    Object.defineProperty(root, 'offsetHeight', { value: 240 })
    const corner = root.querySelector('section > span') as HTMLElement
    corner.setPointerCapture = jest.fn()
    fireEvent.pointerDown(corner, { button: 0, clientX: 0, clientY: 0 })
    fireEvent.pointerMove(corner, { clientX: 260, clientY: 0 })
    fireEvent.pointerMove(corner, { clientX: 260, clientY: 50 })
    expect(stack.saves).toBe(0)
    fireEvent.pointerUp(corner)

    await waitFor(() => expect(stack.saves).toBe(1))
    expect(stack.doc?.widgets).toEqual([
      { ...stored('drive'), size: { span: 2, height: 288 } },
      stored('gone')
    ])
  })

  it('goes back to the stored widgets when the save fails', async () => {
    const stack = makeStack([stored('drive')])
    await setup(stack)
    stack.fail = true

    openGallery()
    click('Add Recent notes to Home')
    expect(
      screen.getByRole('button', { name: 'Remove Recent notes from Home' })
    ).toBeInTheDocument()

    await screen.findByRole('button', { name: 'Add Recent notes to Home' })
    stack.fail = false
    click('Add Recent notes to Home')
    await waitFor(() => expect(stack.doc?.widgets).toHaveLength(2))
    await settle()
  })

  it('does not fetch anything without the flag', () => {
    ;(flag as unknown as jest.Mock).mockReturnValue(false)
    const { client } = makeStack()
    const query = jest.spyOn(client, 'query')
    render(
      <CozyProvider client={client}>
        <WidgetsProvider>Home</WidgetsProvider>
      </CozyProvider>
    )

    expect(query).not.toHaveBeenCalled()
  })
})
