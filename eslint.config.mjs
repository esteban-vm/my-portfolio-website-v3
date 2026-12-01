import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'
import perfectionist from 'eslint-plugin-perfectionist'
import tailwindcss from 'eslint-plugin-tailwindcss'
import { defineConfig, globalIgnores } from 'eslint/config'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  perfectionist.configs['recommended-natural'],
  tailwindcss.configs.recommended,
  prettier,
  globalIgnores([
    // Default ignores of eslint-config-next:
    'node_modules',
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
  {
    rules: {
      'perfectionist/sort-imports': [
        'warn',
        {
          newlinesBetween: 0,
          order: 'asc',
          sortSideEffects: true,
          type: 'natural',
        },
      ],
    },
    settings: {
      /** @type {import('eslint-plugin-tailwindcss').PluginSettings} */
      tailwindcss: {
        cssConfigPath: './src/styles/css/globals.css',
      },
    },
  },
])

export default eslintConfig
