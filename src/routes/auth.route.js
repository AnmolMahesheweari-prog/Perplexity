const express = require("express");
const {
  register,
  emailVerify,
  login,
  getMe,
} = require("../controllers/auth.controller");
const {
  registerValidation,
  loginValidataion,
} = require("../middleware/auth.validator");

const authUser = require("../middleware/auth.middleware");

const authRoute = express.Router();

authRoute.post("/register", registerValidation, register);
authRoute.get("/email-verify", emailVerify);
authRoute.post("/login", loginValidataion, login);
authRoute.get("/get-me", authUser, getMe);

module.exports = authRoute;
