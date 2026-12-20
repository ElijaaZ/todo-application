const express = require("express");
const router = express.Router();

const {
  createNote,
  getAllNotes,
  deleteNote,
  updateNote,
} = require("../controllers/notes");

router.get("/", getAllNotes);
router.post("/", createNote);
router.patch("/:id", updateNote);
router.delete("/:id", deleteNote);

module.exports = router;
