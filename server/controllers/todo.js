const Todo = require("../models/Todo");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

exports.createTodo = async (req, res) => {
  try {
    const { title, description, date } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    if (!date) {
      return res.status(400).json({ message: "Date is required" });
    }

    const todoData = {
      title,
      description,
      date,
    };

    const todo = new Todo(todoData);
    const savedTodo = await todo.save();

    return res.status(201).json(savedTodo);
  } catch (error) {
    console.error("createTodo error:", error);
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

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

exports.updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, date, completed } = req.body;

    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { title, description, date, completed },
      { new: true },
    );

    if (!updatedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    return res.status(200).json(updatedTodo);
  } catch (error) {
    console.error("updateTodo error:", error);
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};
