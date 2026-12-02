import { test, expect } from '@playwright/test';

test.describe('Handling multiple inputs', () => {

    const users = [
        { username: 'standard_user', password: 'secret_sauce', expectedText: "Sauce Labs Backpack" },
        { username: 'problem_user', password: 'secret_sauce', expectedText: "Sauce Labs Bike Light" },
        { username: 'problem_user1', password: 'secret_sauce', expectedText: "Sauce Labs Bike Light" },
        { username: 'problem_user2', password: 'secret_sauce', expectedText: "Sauce Labs Bike Light" },
        { username: 'problem_user3', password: 'secret_sauce', expectedText: "Sauce Labs Bike Light" },
        { username: 'problem_user4', password: 'secret_sauce', expectedText: "Sauce Labs Bike Light" }
    ]

    for (const user of users) {

        test(`Handling multiple inputs for ${user.username}`, async ({ page }) => {

            await page.goto('https://www.saucedemo.com/')
            await page.getByPlaceholder('Username').fill(user.username)
            await page.getByPlaceholder('Password').fill(user.password)
            await page.locator('#login-button').click()
            await expect(page.getByText(user.expectedText)).toBeVisible()


        })

    }

})

