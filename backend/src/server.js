const app = require("./app");
const connectDB = require("./config/db.js")
const PORT = process.env.PORT || 5000;




async function startServer(){
  try{
    await connectDB();
    app.listen(PORT , ()=>{
        console.log(`Server is running on http://localhost:${PORT}`);
    });
  }catch(err){
    console.error("Failed to connect to start Server",err);
    process.exit(1);
  }
}

startServer();

