const express = require("express");
const path = require("node:path");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (request, response) => {
  response.render("home", {
    person: { name: "Member" },
    groups: [],
  });
});

const port = process.env.PORT || 3000;

app.listen(port, "127.0.0.1", () => {
  console.log(`Dashboard running at http://localhost:${port}`);
});
