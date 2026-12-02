import {test, expect} from '@playwright/test'
import testData from '../testData.json'
import fs from 'fs'
import { parse } from 'csv-parse/sync'
import XLSX from 'xlsx'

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


test('Read data from csv file', async()=> {
    
    const csvData = fs.readFileSync('downloads/practice-data.csv')

    const data: Array<{id: string, name: string}> = parse(csvData, {
        columns: true,
    })

    for(const row of data) {
        console.log(row.name)
    }

})



test('Read data from excel file', async()=> {
    
    //const sheetname = ['sheet1', 'sheet2']

    const file = XLSX.readFile('downloads/Book1.xlsx')

    const sheet = file.Sheets['Sheet1']

    // const data = XLSX.utils.sheet_to_json(sheet)

    // console.log(data)

    const cellValue = sheet['C3']

    console.log(cellValue.v)

})