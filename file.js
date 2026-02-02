import {promises as fs} from 'fs'

const filePath = "./users.json"

export async function getData(){
    const data = await fs.readFile(filePath, "utf-8",)
    return JSON.parse(data)
}

export async function addData(data){
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

