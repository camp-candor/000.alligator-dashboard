import { getEntry } from 'astro:content'
import type { APIRoute } from 'astro'

export const GET: APIRoute = async ({ params }) => {
    const { id } = params
    if (!id) {
        return new Response(null, {
            status: 404,
            statusText: 'Not found',
        })
    }

    const entry = await getEntry('language-models', id)

    if (!entry) {
        return new Response(null, {
            status: 404,
            statusText: 'Not found',
        })
    }

    return new Response(JSON.stringify(entry.data), {
        status: 200,
        headers: {
            'Content-Type': 'application/json',
        },
    })
}
