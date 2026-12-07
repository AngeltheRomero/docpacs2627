const express = require("express");
const sessions = require('express-session');
const app = express();


const PORT = 9804; app.listen(PORT, function (err) {
    if (err) console.log("Error in server setup")
    console.log("Server listening on Port", PORT);
});