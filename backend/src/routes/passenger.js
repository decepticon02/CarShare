const express = require("express");
const path = require("path");
const authMiddleware = require("../middleware/authMiddleware");

const passenger = express.Router();

passenger.get("/",authMiddleware, (req, res, next)=>{
    if(req.user.role !=="passenger"){
        return res.status(403).send("Not allowed");
    }
    res.sendFile(path.join(__dirname, "../../Frontend/pages/passenger/passenger.html"))
});


module.exports = passenger;