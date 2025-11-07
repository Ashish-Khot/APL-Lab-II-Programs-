let http=require('http');

http.createServer(  function (req,res) {

    res.writeHead(200,{'Context-type':'text/html'});

    res.end("Hello World");
} ).listen(8080);


console.log("Server is running at localhost:8080");