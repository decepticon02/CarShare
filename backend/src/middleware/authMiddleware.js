const jwt = require("jsonwebtoken");

function authMiddleware(req, res , next){


    const token = req.query.token; 

    
    if(!token){
        return res.status(401).json({
            message:"Access Denied, no token provided"
        });
    } 

    try{
        const verified = jwt.verify(token, "super_secret_key");
        req.user = verified;
        next();
    }catch(err){
        console.error("Token verification failed:", err);
        res.status(400).json({
            message: "Invalid token"
        });
    }
}

module.exports = authMiddleware;