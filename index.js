const express = require("express");
const app = express();
const fs = require('node:fs');

const siteRequest = (url, res) => {
    fs.readFile( url, 'utf-8', (err, data) => {
            if (err) {
                console.error(err)
                return
            }
            res.send(data)
        })
}

app.get("/", (req, res) => siteRequest('./index.html', res));
app.get("/about", (req, res) => siteRequest('./about.html', res))
app.get('/contact-me', (req, res) => siteRequest("./contact-me.html", res))
app.use((req, res) => {
    res.status(404);
    siteRequest('./404.html', res);
});

const PORT = 3000;
app.listen(PORT, (error) => {
  // This is important!
  // Without this, any startup errors will silently fail
  // instead of giving you a helpful error message.
  if (error) {
    throw error;

  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});
