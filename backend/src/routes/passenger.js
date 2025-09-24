const express = require("express");
const path = require("path");
const authMiddleware = require("../middleware/authMiddleware");

const passenger = express.Router();


const frontendRoot = path.resolve(__dirname, "../../../frontend");
passenger.get("/", authMiddleware, (req, res) => {
  if (req.user.role !== "passenger") return res.status(403).send("Not allowed");
  res.sendFile(path.join(frontendRoot, "pages/passenger/passenger.html"));
});

module.exports = passenger;