import { defineMiddleware } from 'astro:middleware'

/**
 * Open public access middleware: all routes pass through without authentication.
 */
export const onRequest = defineMiddleware((_context, next) => next())
