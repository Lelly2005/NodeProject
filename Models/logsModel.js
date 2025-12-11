const fs = require("fs");
const path = require("path");

const logFilePath = path.join(__dirname, "../logs/task-log.txt");

const displayContent = (callback) => {
  fs.readFile(logFilePath, "utf8", (err, data) => {
    if (err) {
      if (err.code === "ENOENT") {
        return callback(null, "Log file is empty or does not exist");
      }
      return callback(err, null);
    }
    callback(null, data);
  });
};

const deleteLogs = (callback) => {
  fs.unlink(logFilePath, (err) => {
    if (err) {
      if (err.code === "ENOENT") {
        return callback(null, "Log file does not exist");
      }
      return callback(err, null);
    }
    callback(null, "Log file deleted successfully");
  });
};

module.exports = { displayContent, deleteLogs };
