//Mariam Amal Kamil
const express = require("express");
const app = express();
const logger = require("./logger");
const PORT = 3000;

const users = [
  { username: "kamil", password: "123456789", role: "admin" },
  { username: "linus", password: "trovades123", role: "admin" },
  { username: "admin", password: "admin", role: "user" },
  { username: "gfedcba", password: "abcdefg", role: "user" },
];

let currentUser = null;

app.use(logger);

const checkAdminAuth = (req, res, next) => {
  const { user } = req.query;

  if (user === "admin") {
    next();
  } else {
    res.status(403).send("Access Denied");
  }
};

app.get("/", (req, res) => {
  res.send("ברוכים הבאים לדף הבית!");
});

app.get("/public", (req, res) => {
  res.send("זהו דף ציבורי.");
});

app.get("/admin", checkAdminAuth, (req, res) => {
  res.send("ברוכים הבאים לעמוד הניהול!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
