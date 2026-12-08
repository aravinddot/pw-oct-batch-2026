import { test, expect } from '@playwright/test'


test.describe('API Auth tests', async () => {


    test('Basic Authentication', async ({ request }) => {

        const response = await request.get('https://postman-echo.com/basic-auth', {
            headers: {
                Authorization: `Basic ${Buffer.from('postman:password').toString('base64')}`
            }
        })

        console.log(await response.json())

    })

    test('Bearer Token Authentication', async ({ request }) => {

        const token = process.env.GITHUB_TOKEN
        test.skip(!token, 'Set GITHUB_TOKEN to run this test')

        const response = await request.get('https://api.github.com/user/repos', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        console.log(await response.json())

    })

    test('API Key Authentication', async ({ request }) => {
        const apiKey = process.env.OPENWEATHER_API_KEY
        test.skip(!apiKey, 'Set OPENWEATHER_API_KEY to run this test')

        const response = await request.get('https://api.openweathermap.org/data/2.5/weather', {
            params: {
                q: 'chennai',
                appid: apiKey!
            }
        })

        console.log(await response.json())

    })

})