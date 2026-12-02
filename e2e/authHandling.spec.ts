import { test, expect, chromium, Browser, BrowserContext, Page } from '@playwright/test'
import { obj } from '../testData'

test.describe('Authentication Handling', () => {

    let browser: Browser;
    let context: BrowserContext;
    let page: Page;

    test.beforeAll(async () => {
        test.setTimeout(180000)
        browser = await chromium.launch()
        context = await browser.newContext()
        page = await context.newPage()
        await page.goto('https://testcms.reco-claims.ca/Login')
        await page.locator('[name="Username"]').fill('info+programmanager@xlgclaims.com')
        await page.locator('[name="Password"]').fill('XlgTest-2026!')
        await page.locator('[type="submit"]').click()
        await page.waitForTimeout(15000)
        await context.storageState({ path: 'storageState.json' })
        await browser.close()

    })

    test.beforeEach(async () => {
        test.setTimeout(180000)
        browser = await chromium.launch()
        context = await browser.newContext({ storageState: 'storageState.json' })
        page = await context.newPage()
        await page.goto('https://testcms.reco-claims.ca/')
    })

    test.afterEach(async () => {
        await browser.close()
    })

    // test.afterAll(async () => {
    //     await browser.close()
    // })


    test('Verify Search box is visible', async () => {
        test.setTimeout(180000)
        await page.getByPlaceholder('Search').waitFor({state: 'visible'})
        await expect(page.getByPlaceholder('Search')).toBeVisible()
        await page.waitForTimeout(5000)
    })


    test('Verify Table Header is visible', async () => {
        test.setTimeout(180000)
        await page.locator('thead').waitFor({state: 'visible'})
        await expect(page.locator('thead')).toBeVisible()
        await page.waitForTimeout(5000)
    })


    test('Verify new claim button is visible', async () => {
        test.setTimeout(180000)
        await page.getByRole('button').getByText('New Claim').waitFor({state: 'visible'})
        await expect(page.getByRole('button').getByText('New Claim')).toBeVisible()
        await page.waitForTimeout(5000)

    })




})