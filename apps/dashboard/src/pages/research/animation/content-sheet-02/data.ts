import type { DossierFile, DatabaseSchema } from './types'

export const initialDatabase: DatabaseSchema = {
    campaignMeta: {
        registryTitle: 'ARCHIVAL INTEL REGISTRY',
        matrixSubtitle: 'ZERO-PAD DOSSIER MATRIX',
        systemClassification: 'CLASSIFIED ARCHIVAL DOSSIER',
        clearanceState: 'VERIFIED_DATA',
        campaignTitle: 'TACTICAL CAMPAIGN DOSSIER',
        sourceVideoUrl: '',
        youtubeUrl: '',
        footerNotice: 'For Camp Candor use only',
    },
}

/**
 * Normalizes an input string to a zero-padded 3-digit identifier if numeric (e.g. "1" -> "001")
 * or returns known aliases ("catharsis-gale" -> "002", "obsidian-intel" -> "003", "paragraph-composition" -> "004", "storytelling-agendas" -> "005", "storytelling-strategy" -> "006", "poor-dialogue" -> "007", "self-insert" -> "008", "momentum" -> "009", "ambiguity" -> "010").
 */
export function normalizeZeroPaddedIdentifier(input: string): string {
    const trimmed = input.trim()
    const lower = trimmed.toLowerCase().replace(/\.json$/, '')

    if (/^\d+$/.test(lower)) {
        return lower.padStart(3, '0')
    }

    if (
        lower === '001' ||
        lower === 'dialogue' ||
        lower === 'screenplay' ||
        lower === 'puzzle'
    ) {
        return '001'
    }
    if (
        lower === '002' ||
        lower === 'catharsis-gale' ||
        lower === 'catharsis' ||
        lower === 'gale'
    ) {
        return '002'
    }
    if (
        lower === '003' ||
        lower === 'obsidian-intel' ||
        lower === 'obsidian' ||
        lower === 'dualpool'
    ) {
        return '003'
    }
    if (
        lower === '004' ||
        lower === 'paragraph' ||
        lower === 'flow' ||
        lower === 'prose' ||
        lower === 'composition'
    ) {
        return '004'
    }
    if (
        lower === '005' ||
        lower === 'agenda' ||
        lower === 'agendas' ||
        lower === 'hotd' ||
        lower === 'got' ||
        lower === 'storytelling-agendas'
    ) {
        return '005'
    }
    if (
        lower === '006' ||
        lower === 'bilton' ||
        lower === 'nick-bilton' ||
        lower === 'strategy' ||
        lower === 'storytelling-strategy'
    ) {
        return '006'
    }
    if (
        lower === '007' ||
        lower === 'poor-dialogue' ||
        lower === 'plot-lock' ||
        lower === 'symptom' ||
        lower === 'exposition' ||
        lower === 'autopilot'
    ) {
        return '007'
    }
    if (
        lower === '008' ||
        lower === 'self-insert' ||
        lower === 'surrogate' ||
        lower === 'mary-sue' ||
        lower === 'author-surrogate' ||
        lower === 'jax'
    ) {
        return '008'
    }
    if (
        lower === '009' ||
        lower === 'momentum' ||
        lower === 'significance' ||
        lower === 'conflict' ||
        lower === 'conflict-myth' ||
        lower === 'phone-metaphor'
    ) {
        return '009'
    }
    if (
        lower === '010' ||
        lower === 'ambiguity' ||
        lower === 'constructed' ||
        lower === 'discovered' ||
        lower === 'subtext' ||
        lower === 'certainty'
    ) {
        return '010'
    }

    return trimmed
}

/**
 * Loads a JSON database schema based on the provided filename or location.
 * Tries local fetch with multiple candidate paths and falls back to bundled schemas.
 */

export async function loadDatabaseFromLocation(
    location: string,
): Promise<DatabaseSchema> {
    const cleanLoc = location.trim()
    const normalizedId = normalizeZeroPaddedIdentifier(cleanLoc)

    // 1. Check in-memory preloaded collection cache if available
    if (
        typeof window !== 'undefined' &&
        (window as any).ANIMATION_COLLECTION_DATA
    ) {
        const preloaded = (window as any).ANIMATION_COLLECTION_DATA[
            normalizedId
        ]
        if (
            preloaded &&
            (preloaded.dualPoolOverview ||
                preloaded.campaignMeta ||
                preloaded.modules)
        ) {
            return preloaded as DatabaseSchema
        }
    }

    // 2. Fetch from candidate API endpoint
    const candidate = `/research/animation/content-sheet-02/api/${normalizedId}.json`

    try {
        const response = await fetch(candidate, {
            headers: {
                Accept: 'application/json',
            },
        })
        if (response.ok) {
            const contentType = response.headers.get('content-type') || ''
            if (contentType.includes('application/json')) {
                const data = await response.json()
                if (
                    data &&
                    (data.dualPoolOverview || data.campaignMeta || data.modules)
                ) {
                    return data as DatabaseSchema
                }
            }
        }
    } catch (err) {
        console.warn(`Failed to fetch from candidate ${candidate}:`, err)
    }

    throw new Error(
        `Unable to load JSON database schema from identifier/file: "${location}". Expected zero-padded identifier like "001", "002", etc.`,
    )
}
