const express = require("express");
const sessions = require('express-session');
const app = express();

app.get("/chat", (req, res) => {
    res.send("Yo");
});

//db.exec(`
//    CREATE TABLE IF NOT EXISTS users(
//    id INTEGER PRIMARY KEY,
//    username TEXT UNIQUE,
//    password_hash TEXT,
//    created_at TEXT DEFAULT CURRENT_TIMESTAMP
//    )
//`);


const PORT = 9804; app.listen(PORT, function (err) {
    if (err) console.log("Error in server setup")
    console.log('Server is running on http://localhost:9804');
});