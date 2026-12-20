const Note = require("../models/Notes");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

exports.createNote = asyncHandler(async (req, res) => {
  const { title, description } = req.body || {};

  const note = await Note.create({
    title,
    description,
  });

  res.status(201).json(note);
});

exports.getAllNotes = asyncHandler(async (req, res) => {
  const notes = await Note.find();

  res.status(200).json(notes);
});

exports.updateNote = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body || {};

  const updatedNote = await Note.findByIdAndUpdate(
    id,
    { title, description },
    { new: true, runValidators: true },
  );

  if (!updatedNote) {
    throw new AppError("Note not found", 404);
  }

  res.status(200).json(updatedNote);
});

exports.deleteNote = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const deletedNote = await Note.findByIdAndDelete(id);

  if (!deletedNote) {
    throw new AppError("Note not found", 404);
  }

  res.status(200).json({
    message: "Note deleted successfully",
  });
});
