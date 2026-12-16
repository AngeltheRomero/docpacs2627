const express = require("express");
const { createServer } = require('node:http');
const { Server } = require('socket.io');
const bcrypt = require("bcrypt");
const session = require('express-session');
const db = require('./database.js');
const app = express();
app.set('view engine', 'ejs');
const databaseRouter = require('./database.js');
app.use(express.urlencoded({ extended: false }));

app.use(session({
    secret: "shushitsasupersecretsecret",
    resave: false,
    saveUninitialized: false,
    name: "ThisCookieSavesInfo",
    cookie: {
        httpOnly: true,
        sameSite: 'lax'
    }

}));

function isAuthenticated(req, res, next) {

    if (req.session.userId) {
        next();
    } else {
        res.redirect("/login");
    }

}


app.get("/", (req, res) => {
    res.send("Go visit http://localhost:3898/chat for more content!");
});

app.get("/chat", isAuthenticated, (req, res) => {
    res.render("chat", {
        title: "Here is the chat page!",
        message: "Hi! Welcome!",
        error: "One of two is incorrect! Try again!"
    });
});

const server = createServer(app);
const io = new Server(server);

const PORT = 3898; server.listen(PORT, function (err) {
    if (err) console.log("Error in server setup")
    console.log('Server is running on http://localhost:3898')
});


// GET Register Route
app.get("/register", (req, res) => {
    if (req.session.userId) {
        res.redirect("/")
    }
    else {
        res.render("register", {
            title: "Dont' Have An profile? Sign up here!",
            message: "We encourage new users to sign up and join the fun!",
            error: null
        });
    }
});

// /POST Register Route
app.post("/register", (req, res) => {
    console.log("POST /register hit!");
    const username = req.body.username;
    const password = req.body.password;
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (trimmedUsername === "" || trimmedPassword === "") {
        res.status(400).render('register', {
            title: "No Can Do! Your Missing Stuff!",
            message: "Please Fill Out All Fields!",
            error: "Please Fill All Fields In Order To Make An profile And try Again!"
        });
    }

    else if (trimmedUsername.length < 3 || trimmedUsername.length > 30) {
        res.status(400).render('register', {
            title: "Invalid username!",
            message: "The username provided isn't matched up to our requirements",
            error: "The username should be between 3 to 30 characters!"
        });
    }

    else if (trimmedPassword.length < 4 || trimmedPassword.length > 30) {
        res.status(400).render('register', {
            title: "Invalid password!",
            message: "The password provided isn't matched up to our requirements",
            error: "Your password should be between 3 to 30 characters!"
        });
    }

    else {
        //const checkUserQuery = db.prepare('SELECT id FROM users WHERE username = ?');
        db.get(
            'SELECT id FROM users WHERE username = ?',
            [trimmedUsername],
            (err, row) => {
                if (row) {
                    res.status(400).render('register', {
                        title: "Can't Use That Username!",
                        error: "Sorry! But that username is already in use!",
                        message: "No Can Do! That Username Is In Use! Maybe Try Altering Some Things"
                    });
                }
                else {
                    const hashedPassword = bcrypt.hashSync(trimmedPassword, 10);
                    db.run(
                        'INSERT INTO users (username, password_hash) VALUES (?, ?)',
                        [trimmedUsername, hashedPassword],
                        function (err) {
                            if (err) {
                                res.status(500).render('register', {
                                    title: "Sorry Can't Do It",
                                    error: "This Account Couldn't Be Made!",
                                    message: "Something Is Inccorect Here, Try Again!"
                                });
                                return;
                            }
                            else {
                                res.redirect("/login")
                            }
                        }
                    );
                }
            }
        );
    }
});

// GET Login Route
app.get("/login", (req, res) => {
    if (req.session.userId) {
        res.redirect(
            "/chat"
        )
    }

    else {
        res.render("login", {
            title: "Welcome Back! Sign in here!",
            message: "We Welcome You back!",
            error: null
        })
    }
});

// POST Login Route
app.post("/login", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (trimmedUsername === "" || trimmedPassword === "") {
        res.status(400).render('login', {
            title: "We Can't Accept Blank Fields!",
            message: "Make Sure You Fill Out Everything In The Login Fields!",
            error: "No Password Or Username Was Given!"
        });
    }
    else {
        db.get(
            'SELECT id, username, password_hash FROM users WHERE username = ?',
            [trimmedUsername],
            (err, row) => {
                if (!row) {
                    res.status(400).render('login', {
                        title: "Sorry, Log In Information Is Incorrect!",
                        error: "Incorrect Log In Information",
                        message: "Something Is Inccorect Here, Try Again!"
                    });
                }
                else {
                    const passwordMatches = bcrypt.compareSync(trimmedPassword, row.password_hash);
                    if (passwordMatches) {
                        req.session.userId = row.id;
                        req.session.username = row.username;
                        res.redirect("/chat");
                    }
                    else {
                        return res.status(400).render('login', {
                            title: "Login Failed!",
                            message: "We can't find ya! Try Again!",
                            error: "Invalid username or password!!!"
                        });
                    }
                }
            }
        );
    }
});

// POST Logout
app.post("/logout", (req, res) => {
    req.session.destroy(error => {
        if (error) {
            return res.status(500).json({ message: "Logout failed!" });
        }
        res.redirect("/login")
    });
});