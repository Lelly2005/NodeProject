const express = require("express");
const app = express();
var path = require("path");
require("dotenv").config();

const PORT = process.env.PORT || 5000;
const tasks = require("./Routers/tasksRouter");
const logs = require("./Routers/logsRouter");

//הגדרת מנוע התבניות
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.get("/", (req, res) => {
  res.render("addTask"); 
});
app.use("/logs", logs);
app.use("/tasks", tasks);
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
