// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import pluginVueA11y from "eslint-plugin-vuejs-accessibility";

export default withNuxt(
  ...pluginVueA11y.configs["flat/recommended"],
  {
    ignores: [
      '**/node_modules/**',
      '**/.nuxt/**',
      '**/dist/**',
      'nuxt.config.ts',
    ],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/no-empty-function': 'error',
      '@typescript-eslint/no-magic-numbers': ['error', { ignore: [-1, 0, 1, 2], ignoreArrayIndexes: true }],
      'max-params': ['warn', { max: 3 }],
      'max-lines-per-function': ['warn', { max: 50, skipBlankLines: true }],
      'vuejs-accessibility/label-has-for': ['error', {
        required: { some: ['nesting', 'id'] },
      }],
    }
  }
)
