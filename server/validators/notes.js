const { body, param } = require("express-validator");

const validateId = [param("id").isMongoId().withMessage("Invalid note ID")];

const validateCreateNote = [
  body("title")
    .isString()
    .withMessage("Title must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Title is required"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),
];

const validateUpdateNote = [
  ...validateId,

  body("title")
    .optional()
    .isString()
    .withMessage("Title must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),
];

module.exports = {
  validateId,
  validateCreateNote,
  validateUpdateNote,
};
