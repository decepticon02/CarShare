const express = require("express");
const path = require("path");
const authMiddleware = require("../middleware/authMiddleware");
const Drive = require("../models/Drive");
const passenger = express.Router();


const frontendRoot = path.resolve(__dirname, "../../../frontend");

passenger.get("/", authMiddleware, (req, res) => {
  if (req.user.role !== "passenger") return res.status(403).send("Not allowed");
  res.sendFile(path.join(frontendRoot, "pages/passenger/passenger.html"));
});

passenger.get("/avaliable-drives", authMiddleware, async (req, res, next) => {
  if (req.user.role !== "passenger") return res.status(403).send("Not allowed");
  try{
    const drives = await Drive.find({ seats: { $gt: 0 } }).lean();
    
    
    res.json({ 
      success: true,
      drives
    });

  }catch(err){
    console.error("Error fetching avaliable drives:", err);
    res.status(500).json({ 
      success: false, 
      message: "Server error" 
    });
  }
});

passenger.post("/join/:driveId", authMiddleware, async (req, res) => {
  if (req.user.role !== "passenger") return res.status(403).send("Not allowed");
  try {
    const drive = await Drive.findById(req.params.driveId);
    if (!drive) return res.status(404).json({ success: false, message: "Drive not found" });

    if (drive.seats <= 0) return res.status(400).json({ success: false, message: "No seats available" });
    if (drive.passengers?.includes(req.user.id)) {
      return res.status(400).json({ success: false, message: "Already joined" });
    }

    drive.passengers.push(req.user.id);
    drive.seats -= 1;
    await drive.save();

    res.json({ success: true, message: "Successfully joined ride" });
  } catch (err) {
    console.error("Join error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// highlight: new cancel route
passenger.post("/cancel/:driveId", authMiddleware, async (req, res) => {
  if (req.user.role !== "passenger") return res.status(403).send("Not allowed");
  try {
    const drive = await Drive.findById(req.params.driveId);
    if (!drive) return res.status(404).json({ success: false, message: "Drive not found" });

    if (!drive.passengers?.includes(req.user.id)) {
      return res.status(400).json({ success: false, message: "You haven't joined this ride" });
    }

    drive.passengers = drive.passengers.filter(p => p.toString() !== req.user.id);
    drive.seats += 1;
    await drive.save();

    res.json({ success: true, message: "Successfully canceled ride" });
  } catch (err) {
    console.error("Cancel error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = passenger;