// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import pluginVueA11y from "eslint-plugin-vuejs-accessibility";

export default withNuxt(
  ...pluginVueA11y.configs["flat/recommended"],
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/no-empty-function': 'error',
      '@typescript-eslint/no-magic-numbers': 'error',
      'max-params': ['warn', { max: 3 }],
      'max-lines-per-function': ['error', { max: 50, skipBlankLines: true }],
      'vuejs-accessibility/label-has-for': ['error', {
        required: { some: ['nesting', 'id'] },
      }],
    }
  }
)
