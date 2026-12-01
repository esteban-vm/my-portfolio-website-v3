/**
 * @see https://prettier.io/docs/configuration
 * @type {import("prettier").Config & import('prettier-plugin-tailwindcss').PluginOptions}
 */
const prettierConfig = {
  bracketSpacing: true,
  endOfLine: 'lf',
  jsxSingleQuote: true,
  plugins: ['prettier-plugin-tailwindcss'],
  printWidth: 120,
  semi: false,
  singleQuote: true,
  tabWidth: 2,
  tailwindFunctions: ['clsx', 'tw'],
  tailwindStylesheet: 'src/styles/css/globals.css',
  trailingComma: 'es5',
}

export default prettierConfig
