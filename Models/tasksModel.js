const db = require("../Db/config");
const fs = require("fs");
const Path = require("path");

getTasksList = (callback) => {
  const sql = "SELECT * FROM tasks";
  db.query(sql, (err, results) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, results);
  });
};
addTask = (title, status, callback) => {
  const sqlInsert = "INSERT INTO tasks (title, status) VALUES (?, ?)";

  db.query(sqlInsert, [title, status], (err, result) => {
    if (err) {
      return callback(err, null);
    }

    const insertedId = result.insertId; // קבלת ה-ID של המשימה החדשה

    // כעת נשלוף את המשימה החדשה מהמסד נתונים
    const sqlSelect = "SELECT * FROM tasks WHERE id = ?";

    db.query(sqlSelect, [insertedId], (err, rows) => {
      if (err) {
        return callback(err, null);
      }

      if (rows.length === 0) {
        return callback(new Error("המשימה לא נמצאה"), null);
      }

      callback(null, rows[0]); // החזרת המשימה שנוספה
    });
  });
};

updateTaskStatus = (taskId, callback) => {
  const updateQuery = "UPDATE tasks SET status = 'completed' WHERE id = ?";
  db.query(updateQuery, [taskId], (err, result) => {
    if (err) {
      return callback(err, null);
    }
  });
  const query = "SELECT * FROM tasks WHERE id = ?";
  db.query(query, [taskId], (err, results) => {
    if (err) {
      return callback(err, null);
    }

    if (results.length === 0) {
      return callback(new Error("Task not found"), null);
    }

    const updateTask = results[0]; // המשימה שמצאנו לפני מחיקה
    callback(null, updateTask);
    // כעת נבצע את המחיקה
  });
};
deleteTask = (taskId, callback) => {
  // תחילה נשלוף את המשימה לפני המחיקה
  const selectQuery = "SELECT * FROM tasks WHERE id = ?";
  db.query(selectQuery, [taskId], (err, results) => {
    if (err) {
      return callback(err, null);
    }

    if (results.length === 0) {
      return callback(new Error("Task not found"), null);
    }

    const deletedTask = results[0]; // המשימה שמצאנו לפני מחיקה

    // כעת נבצע את המחיקה
    const deleteQuery = "DELETE FROM tasks WHERE id = ?";
    db.query(deleteQuery, [taskId], (err, result) => {
      if (err) {
        return callback(err, null);
      }

      callback(null, deletedTask); // נחזיר את המשימה שנמחקה
    });
  });
};
module.exports = {
  deleteTask,
  updateTaskStatus,
  addTask,
  getTasksList,
  deleteTask,
};
