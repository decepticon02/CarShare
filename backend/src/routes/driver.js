const express = require("express");
const path= require("path");
const authMiddleware = require("../middleware/authMiddleware");

const driver = express.Router();
const frontendRoot = path.resolve(__dirname, "../../../frontend");
driver.get("/", authMiddleware, (req, res) => {
  if (req.user.role !== "driver") return res.status(403).send("Not allowed");
  res.sendFile(path.join(frontendRoot, "pages/driver/driver.html"));
});

module.exports = driver;