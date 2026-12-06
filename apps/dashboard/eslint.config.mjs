import eslint from '@eslint/js'
import tseslint from 'typescript-eslint'
import eslintPluginAstro from 'eslint-plugin-astro'
import globals from 'globals'

export default tseslint.config(
    eslint.configs.recommended,
    ...tseslint.configs.recommended,
    ...eslintPluginAstro.configs.recommended,
    {
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
                ...globals.vitest,
            },
        },
    },
    {
        ignores: [
            'vcode/**',
            'data/**',
            'node_modules/**',
            '.astro/**',
            'dist/**',
            'public/jsx/**',
            '.wrangler/**',
            '.github/**',
            'src/test/verify-middleware.mjs',
            'src/pages/character-sheet/_components/**',
            'src/pages/character-profile/_components/**',
            'src/pages/event/_components/**',
            'src/pages/artefact-sheet/_components/**',
            'src/pages/setting-sheet/_components/**',
            'src/pages/content-sheet/_components/**',
            'src/components/rule-book/lancer/**',
            'src/components/rule-book/alien/**',
        ],
    },
    {
        files: [
            'src/test/**/*.ts',
            'src/middleware.ts',
            'src/components/rule-book/**/*',
            'src/pages/rule-book/**/*',
        ],
        rules: {
            '@typescript-eslint/no-explicit-any': 'off',
        },
    },
    {
        languageOptions: {
            parserOptions: {
                project: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
        rules: {
            '@typescript-eslint/no-empty-object-type': 'off',
            'no-console': 'off',
            '@typescript-eslint/no-unused-vars': 'warn',
        },
    },
)
