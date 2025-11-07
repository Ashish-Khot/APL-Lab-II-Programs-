let http=require('http');

const listener=function (req,res) {
    res.writeHead(200,{'Context-type':'text/html'});

    res.end("Hello world ! This is method 2");
}

const server= http.createServer(listener)

server.listen(8081);

console.log("Server is running at localhost:8081");