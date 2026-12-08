import { test, expect } from '@playwright/test'



test.describe('Mock API Response, Headers, Abort', async () => {



    test('Mock API Response', async ({ page }) => {


        await page.goto('https://playwright-mastery-academy-app.vercel.app/practice/network-mocking')

        await page.route('https://playwright-mastery-academy-app.vercel.app/api/practice/network/flags', async (route) => {

            await route.fulfill({
                body: JSON.stringify({
                    source: "MOCKED-api",
                    delayMs: 1082,
                    flags: {
                        betaDashboard: "mocked",
                        aiInsights: false,
                        mcpAssist: "Mocked pilot-mode",
                        smartRetries: true
                    },
                    message: "Feature flags loaded from endpoint."
                })
            })
        })

        await page.getByTestId('net-flags-btn').click()

        await page.waitForTimeout(5000)



    })




    test('Mock API Headers', async ({ page }) => {

        await page.goto('https://playwright-mastery-academy-app.vercel.app/practice/network-mocking')

        await page.route('https://playwright-mastery-academy-app.vercel.app/api/practice/network/profile', async(route)=> {

            const headers = {
                ...route.request().headers(),
                'x-intercept-source': 'Mocked Header Value'
            }
            await route.continue({headers})
        })

        await page.getByTestId('net-continue-btn').click()

        await page.waitForTimeout(5000)

    })


    test('Abort API Request', async ({ page }) => {


        await page.goto('https://playwright-mastery-academy-app.vercel.app/practice/network-mocking')

        await page.route('https://playwright-mastery-academy-app.vercel.app/api/practice/network/orders', async(r)=> {

            await r.abort()

        })

        await page.getByTestId('net-orders-btn').click()
        await page.waitForTimeout(5000)


    })







})