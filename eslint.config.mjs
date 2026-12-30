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
  globalIgnores(['node_modules/**', '.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
  {
    rules: {
      /** @type {import('eslint-plugin-perfectionist').SortImportsOptions} */
      'perfectionist/sort-imports': [
        'warn',
        {
          groups: [
            'type-builtin',
            'type-external',
            'type-internal',
            'type-parent',
            'type-sibling',
            'type-index',
            'value-builtin',
            'value-external',
            'value-internal',
            'value-parent',
            'value-sibling',
            'value-index',
            'style',
            'ts-equals-import',
          ],
          newlinesBetween: 0,
          order: 'asc',
          sortSideEffects: true,
          type: 'natural',
        },
      ],
      'perfectionist/sort-jsx-props': ['warn'],
    },
    settings: {
      /** @type {import('eslint-plugin-tailwindcss').PluginSettings} */
      tailwindcss: {
        cssConfigPath: 'src/styles/css/globals.css',
        functions: ['cn'],
      },
    },
  },
])

export default eslintConfig
