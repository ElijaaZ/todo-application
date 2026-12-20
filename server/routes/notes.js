const express = require("express");
const router = express.Router();

const {
  createNote,
  getAllNotes,
  deleteNote,
  updateNote,
} = require("../controllers/notes");

const {
  validateId,
  validateCreateNote,
  validateUpdateNote,
} = require("../validators/notes");

const validateRequest = require("../middleware/validateRequest");

router.get("/", getAllNotes);

router.post("/", validateCreateNote, validateRequest, createNote);

router.patch("/:id", validateUpdateNote, validateRequest, updateNote);

router.delete("/:id", validateId, validateRequest, deleteNote);

module.exports = router;
