const path = require("path"); 
const express = require("express");

const cors = require('cors');
const app = express();


const cookieParser = require("cookie-parser");
app.use(cookieParser());

app.use(cors());
app.use(express.json());





//staticki css i js
app.use("/signup", express.static(path.join(__dirname, "../../frontend/pages/signup")));
app.use(express.static(path.join(__dirname, "../../frontend")));
//rute ka stranicama

app.get("/", (req, res, next)=>{
  res.sendFile(path.join(__dirname, "../../frontend/pages/login/index.html"));

});

app.get("/signup", (req, res, next)=>{
  res.sendFile(path.join(__dirname, "../../frontend/pages/signup/signup.html"));

});

const auth = require("./routes/auth");

app.use("/api",auth);


const driverRoutes = require("./routes/routes_driver");
const passengerRoutes = require("./routes/routes_passenger");

app.use("/driver", driverRoutes);
app.use("/passenger",passengerRoutes);

const newDriveRoute = require("./routes/add_drive");
app.use("/drives", newDriveRoute);
module.exports = app;
