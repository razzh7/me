import { createRequire } from 'node:module'
import { defineConfig, globalIgnores } from 'eslint/config'

// typescript-eslint needs the JavaScript compiler API supplied by TypeScript 6.
const lintRequire = createRequire(new URL('./tools/lint/package.json', import.meta.url))
const nextVitals = lintRequire('eslint-config-next/core-web-vitals')

export default defineConfig([
  ...nextVitals,
  globalIgnores(['.velite/**']),
  {
    rules: {
      'react/react-in-jsx-scope': 'off',
      'react/self-closing-comp': ['error', {
        'component': true,
        'html': false
      }],
      'react/no-unescaped-entities': 'off',
      'indent': ['error', 2],
      'semi': ['error', 'never'],
      'comma-dangle': ['error', 'never'],
      'object-curly-spacing': ['error', 'always'],
      'import/no-relative-packages': 'off',
      'arrow-body-style': ['error', 'as-needed'],
      'object-curly-newline': 'off',
      'no-unused-expressions': 'off',
      'array-callback-return': 'off',
      'no-param-reassign': 'off',
      'no-shadow': 'off',
      'no-unused-vars': ['error', { 'vars': 'all', 'args': 'none' }],
      'import/extensions': 'off',
      'import/prefer-default-export': ['off', { 'target': 'any' }],
      'implicit-arrow-linebreak': 'off',
      'no-restricted-syntax': 'off',
      'no-await-in-loop': 'off',
      'prefer-const': [
        'warn',
        {
          'destructuring': 'all'
        }
      ],
      'no-underscore-dangle': 'off',
      'no-trailing-spaces': 'error',
      '@next/next/no-img-element': 'off'
    }
  }
])
