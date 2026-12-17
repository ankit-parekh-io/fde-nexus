// Match the established stylesheet conventions without changing the cascade.
// Keep standard syntax and error-prevention rules enabled.
export default {
  extends: ['stylelint-config-standard'],
  rules: {
    'declaration-block-single-line-max-declarations': null,
    'at-rule-empty-line-before': null,
    'rule-empty-line-before': null,
    'declaration-empty-line-before': null,
    'custom-property-empty-line-before': null,
    'media-feature-range-notation': null,
    'color-hex-length': null,
    'value-keyword-case': null,
    'declaration-block-no-redundant-longhand-properties': null
  },
  overrides: [
    {
      // Independent component selectors are grouped by feature, not specificity.
      files: [
        'styles/components.css',
        'styles/field-workspace.css',
        'styles/fun-facts.css',
        'styles/guide-layout.css',
        'styles/library-knowledge-desk.css',
        'styles/main.css',
        'styles/theme-picker.css'
      ],
      rules: { 'no-descending-specificity': null }
    },
    {
      // Picker tokens and full palette tokens are intentionally separate blocks.
      files: ['styles/theme-picker.css'],
      rules: { 'no-duplicate-selectors': null }
    },
    {
      // Explicit WebKit fallbacks in the existing base stylesheet.
      files: ['styles/main.css'],
      rules: { 'property-no-vendor-prefix': null }
    }
  ]
};
