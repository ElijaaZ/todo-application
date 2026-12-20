const { body, param } = require("express-validator");

const validateId = [param("id").isMongoId().withMessage("Invalid todo ID")];

const validateCreateTodo = [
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

  body("date")
    .isString()
    .bail()
    .isISO8601({ strict: true })
    .withMessage("A valid date is required"),
];

const validateUpdateTodo = [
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

  body("date")
    .optional()
    .isString()
    .bail()
    .isISO8601({ strict: true })
    .withMessage("Invalid date"),

  body("completed")
    .optional()
    .custom((value) => typeof value === "boolean")
    .withMessage("Completed must be a boolean"),
];

module.exports = {
  validateId,
  validateCreateTodo,
  validateUpdateTodo,
};
