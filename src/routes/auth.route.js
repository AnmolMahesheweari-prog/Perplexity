const express = require("express");
const { register, emailVerify } = require("../controllers/auth.controller");
const { registerValidation } = require("../middleware/auth.validator");

const authRoute = express.Router();

authRoute.post("/register", registerValidation, register);
authRoute.get("/email-verify", emailVerify);

module.exports = authRoute;
