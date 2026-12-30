const http = require('node:http')
const fs = require('node:fs');
const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/about') {
        fs.readFile('./about.html', 'utf-8', (err, data) => {
            if (err) {
                console.error(err)
                return
            }
            res.end(data)
        })
    } else if(req.method === 'GET' && req.url === '/') {
        fs.readFile('./index.html', 'utf-8', (err, data) => {
            if (err) {
                console.error(err)
                return
            }
            res.end(data)
        })
    } else if(req.method === 'GET' && req.url === '/contact-me') {
        fs.readFile('./contact-me.html', 'utf-8', (err,data) => {
            if(err) {
                console.error(err)
            }
            res.end(data)
        })
    } else {
      res.statusCode = 404;
      fs.readFile('./404.html', 'utf-8', (err,data) => {
            if(err) {
                console.error(err)
            }
            res.end(data)
    })
}})

server.listen(8000)