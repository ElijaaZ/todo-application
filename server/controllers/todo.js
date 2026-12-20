const Todo = require("../models/Todo");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

exports.createTodo = asyncHandler(async (req, res) => {
  const { title, description, date } = req.body || {};

  const todo = await Todo.create({
    title,
    description,
    date,
  });

  res.status(201).json(todo);
});

exports.getAllTodos = asyncHandler(async (req, res) => {
  const todos = await Todo.find();

  res.status(200).json(todos);
});

exports.deleteTodo = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const deletedTodo = await Todo.findByIdAndDelete(id);

  if (!deletedTodo) {
    throw new AppError("Todo not found", 404);
  }

  res.status(200).json({
    message: "Todo deleted successfully",
  });
});

exports.updateTodo = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, description, date, completed } = req.body || {};

  const updatedTodo = await Todo.findByIdAndUpdate(
    id,
    { title, description, date, completed },
    { new: true, runValidators: true },
  );

  if (!updatedTodo) {
    throw new AppError("Todo not found", 404);
  }

  res.status(200).json(updatedTodo);
});
