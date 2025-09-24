const jwt = require("jsonwebtoken");
const JWT_SECRET ="super_secret_key"; // use .env in real app

function authMiddleware(req, res, next) {
  try {
    // Read token from cookie (primary). Keep fallback to header or query only if you need it.
    const token = req.cookies?.token || (req.headers.authorization && req.headers.authorization.split(" ")[1]) || req.query.token;

    if (!token) {
      return res.status(401).json({ success: false, message: "Access denied: no token provided" });
    }

    // verify token
    const payload = jwt.verify(token, JWT_SECRET); // will throw if invalid/expired
    // attach payload to req so route handlers can read role/id
    req.user = payload; // { id, role, iat, exp }
    next();
  } catch (err) {
    console.error("authMiddleware error:", err.message || err);
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
}

module.exports = authMiddleware;
