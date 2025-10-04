import express from "express";
import { register, login } from "../controllers/auth.controller.js";
import { body } from "express-validator";
import validate from "../middleware/validate.js";

const router = express.Router();

router.post(
  "/register",
  [
    body("username")
      .isString()
      .withMessage("Username must be a string")
      .isLength({ min: 3, max: 30 })
      .withMessage("Username must be between 3 and 30 characters long"),
    body("email").isEmail().withMessage("Please provide a valid email address"),
    body("fullName.firstName")
      .isString()
      .withMessage("First name must be a string")
      .isLength({ min: 1, max: 50 })
      .withMessage("First name must be between 1 and 50 characters long"),
    body("fullName.lastName")
      .isString()
      .withMessage("Last name must be a string")
      .isLength({ min: 1, max: 50 })
      .withMessage("Last name must be between 1 and 50 characters long"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),

    validate,
  ],
  register
);
router.post(
  "/login",
  [
    body("username").isString().withMessage("Username must be a string"),
    body("email").isEmail().withMessage("Please provide a valid email address"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),
    validate,
  ],
  login
);

export default router;
