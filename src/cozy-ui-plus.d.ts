declare module 'cozy-ui-plus/dist/*' {
  const component: (props: Record<string, unknown>) => JSX.Element
  export default component
}

declare module 'cozy-ui-plus/dist/providers/CozyTheme' {
  import { ReactNode } from 'react'

  interface CozyThemeProps {
    children?: ReactNode
    className?: string
  }

  interface CozyTheme {
    type: string
  }

  export default function CozyTheme(props: CozyThemeProps): JSX.Element
  export function useCozyTheme(): CozyTheme
}

declare module 'twake-i18n' {
  import { ReactNode } from 'react'

  export const I18n: (props: {
    lang: string
    dictRequire: (lang: string) => object
    children: ReactNode
  }) => JSX.Element
  export const useI18n: () => {
    t: (key: string, options?: Record<string, unknown>) => string
    lang: string
    f: (date: string, format: string) => string
  }
}
