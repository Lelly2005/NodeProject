const tasksmodel = require("../Models/tasksModel");
const eventEmitter = require("../utils/eventEmitter");
const logEvent = require("../utils/logger");
showTasksForAdd = (req, res) => {
  const title = req.body.title || ""; // או כל מקור אחר לערך
  const status = req.body.status || ""; // או כל מקור אחר לערך

  // עכשיו תשלח את הערכים ל-EJS
  res.render("tasksView", {
    title: title,
    status: status,
    message: "הוסיפי משימה !",
  });
};
addTask = (req, res) => {
  const { title, status } = req.body;
  console.log({ title, status }); // בדיקה האם הערכים מגיעים

  // וודא שאתה מעביר את הפרמטרים למודל!
  tasksmodel.addTask(title, status, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error adding task");
    }
    console.log(result);
    eventEmitter.emit("-TaskCreated", result);
  });

  tasksmodel.getTasksList((err, result) => {
    // וודא שאתה שולח את התוצאה כ-'result'
    if (err) {
      console.error(err);
      return;
    }

    console.log(result);
    // ודא ש-'tasks' נשלח כראוי לדף ה-EJS
    res.render("tasks-list", { tasks: result });
  });
};
getTasksList = (req, res) => {
  tasksmodel.getTasksList((err, result) => {
    // וודא שאתה שולח את התוצאה כ-'result'
    if (err) {
      console.error(err);
      return;
    }
    console.log(result);
    // ודא ש-'tasks' נשלח כראוי לדף ה-EJS
    res.render("tasks-list", { tasks: result });
  });
};
deleteTask = (req, res) => {
  const { id } = req.params;
  console.log(`מחיקת משימה: ${id}`);

  tasksmodel.deleteTask(id, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("שגיאה במחיקת המשימה");
    }

    console.log("המשימה נמחקה בהצלחה");
    eventEmitter.emit("-TaskDeleted", result);
    // לאחר מחיקה, שלוף את המשימות מחדש והצג את הדף
    tasksmodel.getTasksList((err, tasks) => {
      if (err) {
        console.error(err);
        return res.status(500).send("שגיאה בשליפת המשימות");
      }

      res.render("tasks-list", { tasks });
    });
  });
};
markingTask = (req, res) => {
  const { id } = req.params; // אנחנו לוקחים את ה-id מהגוף של הבקשה
  console.log(id);

  // קוראים לפונקציה שמבצעת את העדכון במסד הנתונים
  tasksmodel.updateTaskStatus(id, (err, result) => {
    if (err) {
      console.error(err);
      res.status(500).send("שגיאה בעדכון המשימה");
      return;
    }

    console.log("הסטטוס שונה");
    eventEmitter.emit("-TaskStatusUpdated", result);
  });
  tasksmodel.getTasksList((err, result) => {
    // וודא שאתה שולח את התוצאה כ-'result'
    if (err) {
      console.error(err);
      return;
    }
    console.log(result);

    // ודא ש-'tasks' נשלח כראוי לדף ה-EJS
    res.render("tasks-list", { tasks: result });
  });
};
module.exports = {
  deleteTask,
  showTasksForAdd,
  addTask,
  getTasksList,
  markingTask,
};
eventEmitter.on("-TaskCreated", (task) => {
  logEvent(
    `Task Created: ID=${task.id}, Title="${task.title},Status=${task.status}"`
  );
});

eventEmitter.on("-TaskStatusUpdated", (task, oldStatus) => {
  logEvent(
    `Task Updated: ID=${task.id}, Title="${task.title}", Status="${task.status}"`
  );
});

eventEmitter.on("-TaskDeleted", (task) => {
  logEvent(
    `Task Deleted: ID=${task.id}, Title="${task.title},Status="${task.status}"`
  );
});
