const express = require("express");
const { register } = require("../controllers/auth.controller");
const { registerValidation } = require("../middleware/auth.validator");

const authRoute = express.Router();

authRoute.post("/register", registerValidation, register);

module.exports = authRoute;
