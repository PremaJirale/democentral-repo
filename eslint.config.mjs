// ESLint "flat" config.
// eslint-config-next 16 ships flat configs, so they are imported directly. (The old FlatCompat
// wrapper from @eslint/eslintrc crashed on them with "Converting circular structure to JSON".)
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      '@typescript-eslint/ban-ts-comment': 'warn',
      '@typescript-eslint/no-empty-object-type': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          args: 'after-used',
          ignoreRestSiblings: false,
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^(_|ignore)',
        },
      ],
    },
  },
  {
    // New React rules in eslint-config-next 16. Warnings (not errors) for now: they flag code in the
    // Payload website template (Header, Card, Theme providers), which still works as it is.
    // Same file pattern as Next's config, because the react-hooks plugin is only loaded for these files.
    files: ['**/*.{js,jsx,mjs,ts,tsx,mts,cts}'],
    rules: {
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/refs': 'warn',
    },
  },
  {
    ignores: ['.next/','src/payload-types.ts', 'src/payload-generated-schema.ts'],
  },
]

export default eslintConfig
