//Mariam Amal Kamil
const express = require("express");
const app = express();
const PORT = 3000;

app.use((req, res, next) => {
  console.log("Hello1");
  next();
});

app.use((req, res, next) => {
  console.log("Hello2");
  next();
});

app.use("/users", (req, res) => {
  res.send("<h1>Users Portal</h1><p>Welcome to the Users section.</p>");
});

app.use((req, res) => {
  res.send("<h1>Main Portal</h1><p>Welcome to the Home page.</p>");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
