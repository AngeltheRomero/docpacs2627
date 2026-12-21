const express = require("express");
const { createServer } = require('node:http');
const http = require('http');
const { Server } = require('socket.io');
const app = express();
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
    res.send("Yo, You ready To Battle? Wait Until I make the Full Game, Then Go Ahead");
});

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello, World!\n');
});


const PORT = 3898; app.listen(PORT, function (err) {
    if (err) console.log("Error in server setup")
    console.log('Server is running on http://localhost:3898')
});

