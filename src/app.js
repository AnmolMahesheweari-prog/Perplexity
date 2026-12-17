const express = require("express");
const authRoute = require("./routes/auth.route");
const cookieParser = require("cookie-parser");
const app = express();
app.use(cookieParser());
app.use(express.json());
app.use("/api/auth", authRoute);

app.get("/", (req, res) => {
  res.status(200).json({ message: "API is running" });
});

module.exports = app;
