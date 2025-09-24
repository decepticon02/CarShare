const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User")


const auth = express.Router();

auth.post("/login", async (req, res, next) =>{
    try{
        const {username, password} = req.body;

        const user = await User.findOne({username});
        if(!user){
            return res.status(401).json({
                success: false,
                message: "Invalid username, user not found"
            });
        }

        const validPswd = await bcrypt.compare(password, user.password);
        if(!validPswd){
            return res.status(401).json({
                success: false,
                message: "Invalid password please check again"
            })
        }

        //generisanje tokena
        const token = jwt.sign(
            { id: user._id, role: user.role },
            "super_secret_key",
            { expiresIn: "1h" }
        ); 
        
        //generisanje cookie na osnovu tokena
        res.cookie("token", token, {
            httpOnly: true,  
            secure: false,    
            sameSite: "lax",
            maxAge: 60 * 60 * 1000, 
            path: "/"
        });

        
        res.json({
            success: true,
            message: "Login successful",
            role: user.role,
            token: token
        });

    }catch(err){
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Server error in /login"
        });
    }
});
auth.get("/me", async (req, res) => {
  try {
    const token = req.cookies?.token || req.query.token; // allow cookie or query
    if (!token) {
      return res.status(401).json({ success: false, message: "Not authenticated" });
    }

    const payload = jwt.verify(token, "super_secret_key"); // 👈 fixed
    const user = await User.findById(payload.id, "-password").lean();
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, user });
  } catch (err) {
    res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
});


auth.post("/logout", (req, res) => {
  res.clearCookie("token", { path: "/" });
  res.json({ success: true, message: "Logged out" });
});



auth.post("/signup", async (req , res, next) =>{
    try{
        const{username, password, phone, email, role} = req.body;
        if (!username || !password || !phone || !email || !role) {
            return res.status(400).json({ 
                success: false,
                message: "All fields are required." 
            });
        }

        const existingUser = await User.findOne({username});
        if(existingUser){
            return res.status(400).json({
                success: false,
                message: "Username is already taken"
            });
        }

        const hashedPswd = await bcrypt.hash(password, 10);

        const newUser = new User({
            username,
            password: hashedPswd,
            phone,
            email,
            role
        });

        await newUser.save();

        res.json({
            success: true,
            message: "User is registered successfully. Please log in"
        });
    }catch (err){
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Server error in /signup"
        });
    }
   
});

module.exports = auth;