const http = require('http')
const server  = http.createServer((req,res)=>{
    if(req.url=="/home")
    {
        res.end("This is home")
    }
    if(req.url == "/profile")
    {
        res.end('this is profile p')
    }
})
server.listen(3000)