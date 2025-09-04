const express = require("express");
const router = express.Router();
const { 
  getTasks, getTask, postTask, putTask, deleteTask, completeTask 
} = require("../controllers/taskControllers");
const { verifyAccessToken } = require("../middlewares.js");

// Routes for tasks
router.get("/", verifyAccessToken, getTasks);
router.get("/:taskId", verifyAccessToken, getTask);
router.post("/", verifyAccessToken, postTask);
router.put("/:taskId", verifyAccessToken, putTask);
router.delete("/:taskId", verifyAccessToken, deleteTask);

// Route to mark a task as completed
router.put("/:taskId/complete", verifyAccessToken, completeTask);

module.exports = router;
