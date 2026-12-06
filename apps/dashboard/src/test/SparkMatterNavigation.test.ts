import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const pagesDir = path.resolve(__dirname, '../pages')

describe('Spark & Matter Navigation Links', () => {
    it('should verify spark.astro contains a button linking to /matter', () => {
        const sparkPath = path.join(pagesDir, 'spark.astro')
        const sparkContent = fs.readFileSync(sparkPath, 'utf-8')

        expect(sparkContent).toContain('id="spark-to-matter-btn"')
        expect(sparkContent).toContain('href="/matter"')
    })

    it('should verify matter.astro contains a button linking to /work/000', () => {
        const matterPath = path.join(pagesDir, 'matter.astro')
        const matterContent = fs.readFileSync(matterPath, 'utf-8')

        expect(matterContent).toContain('id="matter-to-spark-btn"')
        expect(matterContent).toContain('href="/work/000"')
    })

    it('should verify matter.astro contains a button linking to /work/001', () => {
        const matterPath = path.join(pagesDir, 'matter.astro')
        const matterContent = fs.readFileSync(matterPath, 'utf-8')

        expect(matterContent).toContain('id="matter-to-lancer-btn"')
        expect(matterContent).toContain('href="/work/001"')
    })

    it('should verify matter.astro contains a button linking to /work/002', () => {
        const matterPath = path.join(pagesDir, 'matter.astro')
        const matterContent = fs.readFileSync(matterPath, 'utf-8')

        expect(matterContent).toContain('id="matter-to-alien-btn"')
        expect(matterContent).toContain('href="/work/002"')
    })

    it('should verify matter.astro contains a button linking to /work/003', () => {
        const matterPath = path.join(pagesDir, 'matter.astro')
        const matterContent = fs.readFileSync(matterPath, 'utf-8')

        expect(matterContent).toContain('id="matter-to-work-003-btn"')
        expect(matterContent).toContain('href="/work/003"')
    })
})
