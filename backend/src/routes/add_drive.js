const express = require("express");
const Drive = require("../models/Drive");
const authMiddleware = require("../middleware/authMiddleware");

const newDriveRoute = express.Router();


newDriveRoute.post("/", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "driver") {
      return res.status(403).json({ success: false, message: "Only drivers can add drives" });
    }

    const { from, to, date, seats } = req.body;
    const newDrive = new Drive({
      driver: req.user.id,
      from,
      to,
      date,
      seats,
      passengers: []
    });

    await newDrive.save();

    res.json({ success: true, message: "Drive added successfully", drive: newDrive });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error adding drive" });
  }
});

module.exports = newDriveRoute;
