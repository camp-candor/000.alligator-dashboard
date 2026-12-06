import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        globals: true,
        environment: 'node',
        include: [
            'src/**/*.{test,spec}.{ts,tsx,js,jsx}',
            'apps/dashboard/src/**/*.{test,spec}.{ts,tsx,js,jsx}',
        ],
        exclude: [
            'src/e2e.test.ts',
            'apps/dashboard/src/e2e.test.ts',
            '**/node_modules/**',
            '**/dist/**',
        ],
    },
})
