export const prerender = true
import { getCollection, getEntry } from 'astro:content'
import type { APIRoute } from 'astro'

export async function getStaticPaths() {
    const allEntries = await getCollection('film-studies')
    return allEntries.map((entry) => ({
        params: { id: entry.id },
    }))
}

export const GET: APIRoute = async ({ params }) => {
    const { id } = params
    if (!id) {
        return new Response(null, {
            status: 404,
            statusText: 'Not found',
        })
    }

    const entry = await getEntry('film-studies', id)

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
