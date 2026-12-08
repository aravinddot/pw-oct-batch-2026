import { test, expect } from '@playwright/test'



test.describe('API tests', async () => {


    test('GET Method', async ({ request }) => {

        const response = await request.get('http://localhost:3000/products')

        //console.log(await response.json())

        const body = await response.json()

        expect(response.status()).toBe(200)

        expect(response.statusText()).toBe('OK')

        expect(body[0].name).toBe('Blue Top')

        expect(body[0].name).toBeDefined()

        expect(body[0].name.length).toBeGreaterThan(0)

        const value = ["Blue Top", "Men Tshirt", "Sleeveless Dress", "Stylish Dress"]

        expect(value).toContain(body[0].name)

        for (const item of body) {
            console.log(item.name)
        }

    })



    test('POST Method', async ({ request }) => {

        const response = await request.post('http://localhost:3000/products', {
            data: {
                name: "POST Method",
                price: "Rs. 15500",
                brand: "POST Madame",
                category: {
                    usertype: {
                        usertype: "POST Women"
                    },
                    category: "POST Dress"
                }
            }
        })

        expect(response.status()).toBe(201)

        expect(response.statusText()).toBe('Created')

        const body = await response.json()

        console.log(body)

    })


    test('PUT Method', async ({ request }) => {

        const response = await request.put('http://localhost:3000/products/8', {
            data: {
                name: "PUT Method",
                price: "Rs. 15500",
                brand: "PUT Madame",
                category: {
                    usertype: {
                        usertype: "PUT Women"
                    },
                    category: "PUT Dress"
                },
            }
        })

        expect(response.status()).toBe(200)
        expect(response.statusText()).toBe('OK')
    })



     test('PATCH Method', async ({ request }) => {

        const response = await request.patch('http://localhost:3000/products/8', {
            data: {
                price: "Rs. 30000",
            }
        })
        
        expect(response.status()).toBe(200)
        expect(response.statusText()).toBe('OK')
    })



    test('DELETE Method', async ({ request }) => {

        const response = await request.delete('http://localhost:3000/products/9')
        expect(response.status()).toBe(200)
        expect(response.statusText()).toBe('OK')



    })







})