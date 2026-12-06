import fs from 'node:fs'
import path from 'node:path'

export interface RecentResource {
    id: string
    collection: string
    title: string
    slug: string
    url: string
    updatedDate: string
    createdDate: string
    badge: string
    mtime: number
}

export function getRecentResources(limit = 20): RecentResource[] {
    const baseDir = path.resolve(process.cwd(), 'src/content')
    if (!fs.existsSync(baseDir)) return []

    const collections = fs
        .readdirSync(baseDir, { withFileTypes: true })
        .filter((dirent) => dirent.isDirectory())
        .map((dirent) => dirent.name)
    const items: RecentResource[] = []

    for (const col of collections) {
        const dirPath = path.join(baseDir, col)
        if (!fs.existsSync(dirPath)) continue

        const files = fs.readdirSync(dirPath)
        for (const file of files) {
            if (!file.endsWith('.json')) continue
            const filePath = path.join(dirPath, file)
            try {
                const stat = fs.statSync(filePath)
                const id = file.replace(/\.json$/, '')
                const contentStr = fs.readFileSync(filePath, 'utf-8')
                const data = JSON.parse(contentStr)

                let title = file
                let badge = col.toUpperCase()
                let url = ''

                if (col === 'characters') {
                    title =
                        data.metadata?.title ||
                        data.metadata?.name ||
                        data.portrait?.subjectName ||
                        `CHARACTER // ${id}`
                    url = `/character/actor-sheet-01-character-select?json=${id}`
                    badge = 'CHARACTER'
                } else if (col === 'pods') {
                    title = data.podIdentity?.podName
                        ? `${data.podIdentity?.podId || 'POD'}: ${data.podIdentity.podName.toUpperCase()}`
                        : `POD // ${id}`
                    url = `/production/pod-spec-00?json=${id}`
                    badge = 'POD-SPEC'
                } else {
                    title =
                        data.campaignMeta?.campaignTitle ||
                        data.campaignMeta?.sourceVideoTitle ||
                        data.campaignMeta?.registryTitle ||
                        `${col.toUpperCase()} // ${id}`
                    url = `/research/${col}/content-sheet-02?json=${id}`
                    badge = col.toUpperCase()
                }

                const updatedDate = stat.mtime.toISOString().split('T')[0]
                const createdDate = stat.birthtime.toISOString().split('T')[0]

                items.push({
                    id,
                    collection: col,
                    title: title.trim(),
                    slug: `/${col}/${id}`,
                    url,
                    updatedDate,
                    createdDate,
                    badge,
                    mtime: stat.mtimeMs,
                })
            } catch {
                // Skip unparseable or erroring files
            }
        }
    }

    items.sort((a, b) => b.mtime - a.mtime)
    return items.slice(0, limit)
}

export function syncRecentResources(limit = 20): RecentResource[] {
    const recent = getRecentResources(limit)
    const targetPath = path.resolve(
        process.cwd(),
        'src/data/recent-resources.json',
    )
    fs.writeFileSync(targetPath, JSON.stringify(recent, null, 2), 'utf-8')
    return recent
}
