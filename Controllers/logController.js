const fs = require("fs");
const path = require("path");
const logFilePath = path.join(__dirname, "../logs/task-log.txt");

displayContent = (req, res) => {
  fs.readFile(logFilePath, "utf8", (err, data) => {
    if (err) {
      console.error("Error reading log file:", err);
      return res.status(500).json({ message: "Error reading log file" });
    }
    res.json({ logs: data.split("\n").filter((line) => line !== "") });
  });
};

deleteLogs = (req, res) => {
  fs.unlink(logFilePath, (err) => {
    if (err) {
      console.error("Error deleting log file:", err);
      return res.status(500).json({ message: "Error deleting log file" });
    }
    res.status(200).json({ message: "Log file deleted successfully" });
  });
};

module.exports = { displayContent, deleteLogs };
