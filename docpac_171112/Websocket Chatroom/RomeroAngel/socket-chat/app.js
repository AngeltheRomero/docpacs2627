const express = require("express");
const sessions = require('express-session');
const app = express();

app.get("/", (req, res) => {
    res.send("Go visit http://localhost:3898 for more content!");
});

app.get("/chat", (req, res) => {
    res.send("Yo, it's a workin progress");
});

const PORT = 3898; app.listen(PORT, function (err) {
    if (err) console.log("Error in server setup")
    console.log('Server is running on http://localhost:3898');
});