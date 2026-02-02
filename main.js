import { createServer } from "http"
import { getData, addData } from "./file.js"

const PORT = 3001
const contentType = { "Contenet-Type": 'application/json' }



const server = createServer(async (req, res) => {
    if (req.method === 'GET' && req.url === "/users") {
        const users = await getData()
        res.writeHead(200, contentType)
        return res.end(JSON.stringify(users))
    }
    if (req.method === 'GET' && req.url.startsWith("/users/")) {
        const id = Number(req.url.split("/")[2])
        const users = await getData()
        const user = users.find((el) => el.id === id)
        if (!user) {
            res.writeHead(404, contentType)
            return res.end(JSON.stringify({ message: "user not found" }))
        }
        res.writeHead(200, contentType)
        return res.end(JSON.stringify(user))
    }
    if (req.method === "POST" && req.url === '/users') {
        let body = ''
        const users = await getData();
        req.on('data', (part) => {
            body += part
        })

        req.on('end', async () => {
            const parsed = JSON.parse(body || "{}");

            const id = users.length ? users.at(-1).id + 1 : 1;
            const newUser = { id, ...parsed };

            users.push(newUser);
            await addData(users);

            res.writeHead(201, contentType);
            res.end(JSON.stringify(newUser));

        })
        return
    }
    if (req.method === "PUT" && req.url.startsWith("/users/")) {
    const id = Number(req.url.split("/")[2])
    const users = await getData();
    const index = users.findIndex((el) => el.id === id)
    if (index === -1) {
        res.writeHead(404, contentType)
        return res.end(JSON.stringify({ message: "user not found" }));
    }
    let body = ""

    req.on("data", (chunk) => {
        body += chunk
    })

    req.on("end", async () => {
        const parsed = JSON.parse(body) 
        users[index] = { id, ...parsed } 
        await addData(users)
        res.writeHead(200, contentType)
        return res.end(JSON.stringify(users[index]));
    })

    return; 
}

if (req.method === "DELETE" && req.url.startsWith("/users/")) {
    const id = Number(req.url.split("/")[2])
    const users = await getData();
    const index = users.findIndex((el) => el.id === id)
    
    if (index === -1) {
        res.writeHead(404, contentType)
        return res.end(JSON.stringify({ message: "User not found" }));
    }
    
    users.splice(index, 1)
    await addData(users)
    
    res.writeHead(200, contentType)
    return res.end(JSON.stringify({ message: "User deleted successfully" }));
}

})


server.listen(PORT, () => console.log(`Server runnning on ${PORT} port`))