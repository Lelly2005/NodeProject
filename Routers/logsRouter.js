const express = require("express");
const logsRouter = express.Router();
const logsController = require("../Controllers/logController");

logsRouter.get("/", logsController.displayContent);

logsRouter.post("/", logsController.deleteLogs);

module.exports = logsRouter;
