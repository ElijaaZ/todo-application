const express = require("express");
const router = express.Router();

const {
  createTodo,
  getAllTodos,
  deleteTodo,
  updateTodo,
} = require("../controllers/todo");

const {
  validateId,
  validateCreateTodo,
  validateUpdateTodo,
} = require("../validators/todo");

const validateRequest = require("../middleware/validateRequest");

router.get("/", getAllTodos);

router.post("/", validateCreateTodo, validateRequest, createTodo);

router.patch("/:id", validateUpdateTodo, validateRequest, updateTodo);

router.delete("/:id", validateId, validateRequest, deleteTodo);

module.exports = router;
