/**
 * Mock for astro:middleware during unit test execution
 */
export function defineMiddleware<T>(fn: T): T {
    return fn
}

export function sequence(
    ...middlewares: Array<
        (context: unknown, next: () => Promise<unknown>) => Promise<unknown>
    >
) {
    return async (context: unknown, next: () => Promise<unknown>) => {
        async function dispatch(i: number): Promise<unknown> {
            if (i >= middlewares.length) return next()
            return middlewares[i](context, () => dispatch(i + 1))
        }
        return dispatch(0)
    }
}
