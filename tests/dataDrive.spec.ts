import {test, expect} from '@playwright/test'
import testData from '../testData.json'
import fs from 'fs'

const { username, password, url, nested } = testData



test('Read data from Json', async()=> {

    // console.log('Username:', username)
    // console.log('Password:', password)
    // console.log('URL:', url)
    // console.log('Nested Key:', nested.key)
    

    const data = fs.readFileSync('testData.json', 'utf-8')

    const jsonData = JSON.parse(data)

    console.log('Username:', jsonData.username)
    
})