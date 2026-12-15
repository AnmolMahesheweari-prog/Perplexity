const express = require("express");
const authRoute = require("./routes/auth.route");

const app = express();

app.use(express.json());
app.use("/api/auth", authRoute);

app.get("/", (req, res) => {
  res.status(200).json({ message: "API is running" });
});

module.exports = app;
