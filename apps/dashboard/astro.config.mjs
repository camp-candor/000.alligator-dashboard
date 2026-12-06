import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'astro/config'
import cloudflare from '@astrojs/cloudflare'
import tailwindcss from '@tailwindcss/vite'
import clerk from '@clerk/astro'
import react from '@astrojs/react'

const DASHBOARD_ROOT = path.dirname(fileURLToPath(import.meta.url))

function edgeCompatibilityPlugin() {
    return {
        name: 'edge-compatibility',
        enforce: 'post',
        generateBundle(options, bundle) {
            for (const key in bundle) {
                if (
                    bundle[key].type === 'chunk' &&
                    (key.includes('middleware') || key.includes('worker'))
                ) {
                    let code = bundle[key].code

                    // 1. Mock 'fs' and 'node:fs' as a local variable
                    // We use 'var' to allow for broad scoping within the chunk after hoisting
                    const fsMock =
                        'var fs = { existsSync: () => false, readFileSync: () => "" };'
                    code = code.replace(
                        /import\s+\*\s+as\s+fs\s+from\s+["'](node:)?fs["'];?/gi,
                        fsMock,
                    )

                    // 2. Ensure other Node built-ins use the 'node:' prefix for Cloudflare compatibility
                    code = code.replace(
                        /import\s+\*\s+as\s+(\w+)\s+from\s+["'](path|events|crypto|stream|util|buffer)["'];?/gi,
                        'import * as $1 from "node:$2";',
                    )

                    // 3. Fix ESM Hoisting: Move ONLY 'import' statements to the very top.
                    // This prevents the "import declarations must come before any other statements" error
                    // caused by adapter-injected shims like 'globalThis.process'.
                    const lines = code.split('\n')
                    const importLines = []
                    const restLines = []

                    for (const line of lines) {
                        if (line.trim().startsWith('import ')) {
                            importLines.push(line)
                        } else {
                            restLines.push(line)
                        }
                    }

                    bundle[key].code = [...importLines, ...restLines].join('\n')

                    // Assert zero forbidden node globals leaked into edge entrypoint
                    if (bundle[key].code.includes('process.binding(')) {
                        throw new Error(
                            `[EDGE_BUNDLE_LEAK] Node binding leaked in ${key}`,
                        )
                    }
                }
            }
        },
    }
}

function syncRecentResourcesPlugin() {
    function sync() {
        try {
            const baseDir = path.resolve(DASHBOARD_ROOT, 'src/content')
            if (!fs.existsSync(baseDir)) return

            const collections = fs
                .readdirSync(baseDir, { withFileTypes: true })
                .filter((dirent) => dirent.isDirectory())
                .map((dirent) => dirent.name)

            const items = []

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
                        } else {
                            title =
                                data.campaignMeta?.campaignTitle ||
                                data.campaignMeta?.sourceVideoTitle ||
                                data.campaignMeta?.registryTitle ||
                                `${col.toUpperCase()} // ${id}`
                            url = `/research/${col}/content-sheet-02?json=${id}`
                            badge = col.toUpperCase()
                        }

                        const updatedDate = stat.mtime
                            .toISOString()
                            .split('T')[0]
                        const createdDate = stat.birthtime
                            .toISOString()
                            .split('T')[0]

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
                        // skip
                    }
                }
            }

            items.sort((a, b) => b.mtime - a.mtime)
            const top20 = items.slice(0, 20)
            const targetPath = path.resolve(
                DASHBOARD_ROOT,
                'src/data/recent-resources.json',
            )
            fs.writeFileSync(
                targetPath,
                JSON.stringify(top20, null, 2),
                'utf-8',
            )
        } catch {
            // ignore
        }
    }

    return {
        name: 'sync-recent-resources',
        buildStart() {
            sync()
        },
        configureServer(server) {
            server.watcher.on('all', (_event, filePath) => {
                if (
                    filePath.includes('src/content') ||
                    filePath.includes('src\\content')
                ) {
                    sync()
                }
            })
        },
        handleHotUpdate({ file }) {
            if (
                file.includes('src/content') ||
                file.includes('src\\content')
            ) {
                sync()
            }
        },
    }
}

export default defineConfig({
    output: 'server',
    server: {
        host: '0.0.0.0',
        port: 3000,
    },
    adapter: cloudflare({
        prerenderEnvironment: 'node',
    }),
    integrations: [clerk(), react()],
    vite: {
        optimizeDeps: {
            include: [
                'react',
                'react-dom',
                'react/jsx-runtime',
                'lucide-react',
                'marked',
                'nanostores',
                'motion',
            ],
        },
        resolve: {
            alias: process.argv.includes('build')
                ? {}
                : {
                      'cloudflare:workers': path.resolve(
                          DASHBOARD_ROOT,
                          'src/cf-mock.ts',
                      ),
                  },
        },
        plugins: [
            tailwindcss(),
            syncRecentResourcesPlugin(),
            edgeCompatibilityPlugin(),
        ],
        ssr: {
            noExternal: [/@clerk/],
            external: [
                'cloudflare:workers',
                'node:path',
                'node:events',
                'node:crypto',
                'node:stream',
                'node:util',
                'node:buffer',
                'node:async_hooks',
            ],
        },
    },
})
