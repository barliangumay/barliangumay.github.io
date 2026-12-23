import js from '@eslint/js'
import a11y from 'eslint-plugin-jsx-a11y'
import hooks from 'eslint-plugin-react-hooks'
import ts from 'typescript-eslint'

export default ts.config(
  { ignores: ['dist', 'dist-ssr'] },
  js.configs.recommended,
  ts.configs.recommended,
  a11y.flatConfigs.recommended,
  hooks.configs.flat.recommended,
  { files: ['scripts/**', 'functions/**'], languageOptions: { globals: { process: 'readonly', console: 'readonly', Response: 'readonly', Request: 'readonly', URL: 'readonly', fetch: 'readonly', document: 'readonly', localStorage: 'readonly', window: 'readonly' } } },
)
