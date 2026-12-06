import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import puppeteer, { Browser, Page } from 'puppeteer'

describe('E2E Sanity Check', () => {
    let browser: Browser
    let page: Page

    beforeAll(async () => {
        browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox'],
        })
        page = await browser.newPage()
    })

    afterAll(async () => {
        if (browser) {
            await browser.close()
        }
    })

    it('should load the public creation console', async () => {
        await page.goto('http://localhost:3000/creation-console-01', {
            waitUntil: 'networkidle0',
            timeout: 60000,
        })

        const content = await page.content()
        expect(content.length).toBeGreaterThan(0)
    }, 30000)
})
