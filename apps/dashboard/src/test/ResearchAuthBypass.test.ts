import { describe, expect, it, vi } from 'vitest'

vi.mock('astro:middleware', () => ({
    defineMiddleware: (fn: unknown) => fn,
}))

import { onRequest } from '../middleware'

describe('Public Route Access Middleware', () => {
    it.each([
        '/',
        '/research',
        '/research/art/content-sheet-02',
        '/creation-console-01',
        '/runner/dashboard',
        '/matter',
    ])(
        'allows open public access to %s without auth or redirect',
        async (path) => {
            const mockContext: any = {
                url: new URL(`http://localhost:3000${path}`),
                request: new Request(`http://localhost:3000${path}`),
                locals: {},
                redirect: vi.fn(),
            }

            const expectedResponse = new Response('OK')
            const next = vi.fn().mockResolvedValue(expectedResponse)
            const result = await (onRequest as any)(mockContext, next)

            expect(next).toHaveBeenCalledTimes(1)
            expect(mockContext.redirect).not.toHaveBeenCalled()
            expect(result).toBe(expectedResponse)
        },
    )
})
