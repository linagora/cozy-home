const twakeUi = require('./twake-ui-local')

module.exports = {
  resolver: '<rootDir>/test/jestLib/resolver.js',
  globals: {
    __ALLOW_HTTP__: false,
    __TARGET__: 'browser',
    __SENTRY_TOKEN__: 'token',
    cozy: {}
  },
  moduleDirectories: ['src', 'node_modules'],
  moduleFileExtensions: ['js', 'jsx', 'ts', 'tsx', 'json', 'styl'],
  moduleNameMapper: {
    ...twakeUi.aliases,
    '\\.(png|gif|jpe?g|svg|css)$': '<rootDir>/test/__mocks__/fileMock.js',
    '.styl$': 'identity-obj-proxy',
    '^cozy-client$': 'cozy-client/dist/index',
    '^@/test(.*)': '<rootDir>/test/$1',
    '^@/(.*)$': '<rootDir>/src/$1'
  },
  setupFilesAfterEnv: ['<rootDir>/test/jestLib/setup.js'],
  testEnvironment: '<rootDir>/test/jestLib/jsdom-environment.js',
  testEnvironmentOptions: {
    url: 'http://cozy.localhost:8080/'
  },
  transform: {
    '\\.(js|jsx|mjs)$': [
      '@swc/jest',
      {
        jsc: {
          experimental: {
            plugins: [['@swc-contrib/mut-cjs-exports', {}]]
          },
          parser: {
            jsx: true
          }
        }
      }
    ],
    '\\.(ts|tsx)$': [
      '@swc/jest',
      {
        jsc: {
          experimental: {
            plugins: [['@swc-contrib/mut-cjs-exports', {}]]
          },
          parser: {
            syntax: 'typescript',
            tsx: true
          }
        }
      }
    ],
    '^.+\\.webapp$': '<rootDir>/test/jestLib/json-transformer.js'
  },
  transformIgnorePatterns: [
    'node_modules/(?!@linagora/twake-mui|cozy-ui|cozy-viewer|cozy-search|cozy-bar|cozy-devtools|cozy-harvest-lib|cozy-keys-lib|cozy-sharing|react-swipeable-views-core|copy-text-to-clipboard|pdfjs-dist|react-markdown|remark-[^/]+|micromark[^/]*|mdast-[^/]+|unist-[^/]+|hast-[^/]+|vfile[^/]*|character-entities[^/]*|decode-named-character-reference|property-information|space-separated-tokens|comma-separated-tokens|html-url-attributes|estree-util-[^/]+|unified|bail|trough|devlop|is-plain-obj|trim-lines|zwitch|mime/|longest-streak|ccount|escape-string-regexp|markdown-table)'
  ]
}
