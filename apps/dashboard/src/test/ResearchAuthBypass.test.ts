import { describe, expect, it, vi } from 'vitest'

vi.mock('astro:middleware', () => ({
    defineMiddleware: (fn: any) => fn,
    sequence: (...middlewares: any[]) => {
        return async (context: any, next: any) => {
            let index = 0
            async function dispatch(i: number): Promise<any> {
                if (i >= middlewares.length) return next()
                return middlewares[i](context, () => dispatch(i + 1))
            }
            return dispatch(0)
        }
    },
}))

import { onRequest } from '../middleware'

describe('Research Sector Auth Bypass', () => {
    it('should bypass Clerk authentication for /research root', async () => {
        const mockContext: any = {
            url: new URL('http://localhost:4321/research'),
            request: new Request('http://localhost:4321/research'),
            locals: {},
            redirect: vi.fn(),
        }

        const next = vi.fn().mockResolvedValue(new Response('OK'))
        await onRequest(mockContext, next)

        expect(next).toHaveBeenCalled()
        expect(mockContext.locals.auth).toBeDefined()
        expect(typeof mockContext.locals.auth).toBe('function')
        expect(mockContext.locals.auth()).toEqual({
            userId: null,
            sessionId: null,
            actor: null,
            orgId: null,
            orgRole: null,
            orgSlug: null,
            orgPermissions: null,
            claims: null,
            sessionClaims: null,
            user: null,
        })
    })

    it('should bypass Clerk authentication for /research subpaths', async () => {
        const mockContext: any = {
            url: new URL('http://localhost:4321/research/art/content-sheet-02'),
            request: new Request(
                'http://localhost:4321/research/art/content-sheet-02',
            ),
            locals: {},
            redirect: vi.fn(),
        }

        const next = vi.fn().mockResolvedValue(new Response('OK'))
        await onRequest(mockContext, next)

        expect(next).toHaveBeenCalled()
        expect(mockContext.locals.auth).toBeDefined()
        expect(mockContext.locals.auth().userId).toBeNull()
    })
})
