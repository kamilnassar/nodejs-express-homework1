//Mariam Amal Kamil
//Mariam Amal Kamil

const express = require("express");
const app = express();
const logger = require("./logger");
const authorization = require("./authorize");

app.use(logger);

app.get("/", (req, res) => {
    res.send("ברוכים הבאים לדף הבית!");
});

app.get("/admin", authorization, (req, res) => {
    res.send("ברוכים הבאים לעמוד הניהול!");
});

app.get("/public", (req, res) => {
    res.send("זהו דף ציבורי זמין לכולם.");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});