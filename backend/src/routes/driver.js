const express = require("express");
const path= require("path");
const authMiddleware = require("../middleware/authMiddleware");

const driver = express.Router();

driver.get("/", authMiddleware, (req, res, next)=>{
    if (req.user.role !== "driver") return res.status(403).send("Not allowed");
      res.sendFile(path.join(__dirname, "../../../frontend/pages/driver/driver.html"));
});

module.exports = driver;