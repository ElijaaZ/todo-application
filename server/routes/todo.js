const express = require("express");
const router = express.Router();

const {
  createTodo,
  getAllTodos,
  deleteTodo,
  updateTodo,
} = require("../controllers/todo");

router.get("/", getAllTodos);
router.post("/", createTodo);
router.patch("/:id", updateTodo);
router.delete("/:id", deleteTodo);

module.exports = router;
