const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
// const path = require("path");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static("public"));

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
});

db.connect((err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("MySQL Connected");
});

app.post("/login", (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    const sql =
        "INSERT INTO users (username, password) VALUES (?, ?)";

    db.query(
        sql,
        [username, password],
        (err, result) => {

            if (err) {
                return res.send("Database Error");
            }

            res.send("Try Again");
        }
    );
});

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/facebook.html");
});
app.listen(3000, () => {
    console.log(
        "Server running at http://localhost:3000"
    );
});