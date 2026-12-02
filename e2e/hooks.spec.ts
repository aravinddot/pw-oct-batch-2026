import { test, expect } from '@playwright/test';


test.describe('hooks', async () => {

    // beforeAll, beforeEach, AfterAll, AfterEach

    test.beforeAll(()=> { // first - 1 time
        console.log('Before all executed')
    })

    test.beforeEach(()=> { // before each test - executed multiple times
        console.log('Before each executed')
    })

    test.afterAll(()=> { // last - 1 time
        console.log('After all executed')
    })

    test.afterEach(()=> { // after each test - executed multiple times
        console.log('After each executed')
    })


    test('Test 1', async () => {
        console.log('Test 1 executed')
    })

    test('Test 2', async () => {
        console.log('Test 2 executed')
    })

    test('Test 3', async () => {
        console.log('Test 3 executed')
    })


})