const express = require("express");
const path= require("path");
const authMiddleware = require("../middleware/authMiddleware");

const driver = express.Router();
const frontendRoot = path.resolve(__dirname, "../../../frontend");


driver.get("/", authMiddleware, (req, res) => {
  if (req.user.role !== "driver") return res.status(403).send("Not allowed");
  res.sendFile(path.join(frontendRoot, "pages/driver/driver.html"));
});

const Drive = require("../models/Drive");

driver.get("/my-drives", authMiddleware, async (req, res) => {
  if (req.user.role !== "driver") return res.status(403).send("Not allowed");
  try {
    const drives = await Drive.find({ driver: req.user.id }).lean();
    
    res.json({ 
      success: true,
      drives
    });

  }catch (err) {
    console.error("Error fetching drives:", err);
    res.status(500).json({ 
      success: false, 
      message: "Server error" 
    });
  }
});

module.exports = driver;