const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require("../controllers/taskController");



const { validate } = require("../validators/taskValidator");
const { createTaskSchema } = require("../validators/taskValidator");

router.post("/tasks", auth, validate(createTaskSchema), createTask);

router.get("/tasks", auth, getTasks);

router.get("/tasks/:id", auth, getTaskById);

router.put("/tasks/:id", auth, updateTask);

router.delete("/tasks/:id", auth, deleteTask);


module.exports = router;