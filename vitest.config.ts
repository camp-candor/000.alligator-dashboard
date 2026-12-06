import { defineWorkersConfig } from '@cloudflare/vitest-pool-workers/config'

export default defineWorkersConfig({
    test: {
        testTimeout: 60000,
        include: ['test/unit/**/*.test.ts'],
        poolOptions: {
            workers: {
                wrangler: { configPath: './apps/worker/wrangler.jsonc' },
                singleWorker: true,
                isolatedStorage: false,
                miniflare: {
                    durableObjectsPersist: false,
                    kvPersist: false,
                    r2Persist: false,
                },
            },
        },
    },
})
