var express = require("express");
var tasksRouter = express.Router();
const tasksController = require("../Controllers/tasksController");
const MiddlewareForValid = (req, res, next) => {
  if (!req.body.title) {
    return res
      .status(400)
      .send("פרטי ההרשמה לא מלאים. יש להזין שם משימה ותיאור המשימה.");
  }
  next();
};
tasksRouter.get("/", tasksController.getTasksList);
tasksRouter.get("/add", tasksController.showTasksForAdd);
tasksRouter.post("/add", MiddlewareForValid, tasksController.addTask);
tasksRouter.post(
  "/:id/status",

  tasksController.markingTask
);
tasksRouter.post("/:id", tasksController.deleteTask);
module.exports = tasksRouter;
