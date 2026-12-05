/**
 * @see https://prettier.io/docs/configuration
 * @type {import("prettier").Config & import('prettier-plugin-tailwindcss').PluginOptions}
 */
const prettierConfig = {
  bracketSpacing: true,
  endOfLine: 'lf',
  jsxSingleQuote: true,
  plugins: [
    'prettier-plugin-tailwindcss',
    'prettier-plugin-tailwind-styled-components',
    'prettier-plugin-classnames',
    'prettier-plugin-merge',
  ],
  printWidth: 120,
  semi: false,
  singleQuote: true,
  tabWidth: 2,
  tailwindFunctions: ['clsx', 'tw', 'cn'],
  tailwindStylesheet: 'src/styles/css/globals.css',
  trailingComma: 'es5',
}

export default prettierConfig
