const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    fs.readFile('file.txt', 'utf8', (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end("file not founded");
            return
        }

        res.writeHead(200, { 'Content-Type': 'text/plain' });


        res.end(data);


    });
});


const PORT = 3001;


server.listen(PORT, 'localhost', () => {
    console.log(`server running at http://localhost:${PORT}`);
});