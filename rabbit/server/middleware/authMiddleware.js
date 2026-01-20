// const jwt = require("jsonwebtoken")
// const User = require("../models/User")

// // Middleware to protext routes
// const protect = async(req,res,next)=>{
//     let token;

//     if(
//         req.headers.authorization &&
//          req.headers.authorization.startsWith("Bearer")
//         ){
//             try {
//                 token = req.headers .authorization.split("")[1]
//                 const decoded = jwt.verify(token, process.env.JWT_KEY)

//                 req.user = await User .findById(decoded.user.id).select("-password") // Exclude password
//                 next()
//             } catch (error) {
//                 console.error("Token verification failed", error);
//                 res.status(401).json({message:"Not authorized , token failed"})
//             }
//         }else{
//             res.status(401).json({message:"Not authorized , no token provided"})
//         }
// }
// module.exports = {protect}

const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Middleware to protect routes
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  )
  {
    try {
      // ✅ FIXED HERE
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_KEY);

      req.user = await User.findById(decoded.user.id).select("-password");

      next();
    } catch (error) {
      console.error("Token verification failed:", error.message);
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  } else {
    res.status(401).json({ message: "Not authorized, no token provided" });
  }
};

// // Admin-only middleware
// const admin = (req, res, next) => {
//   if (req.user && req.user.role === "admin") {
//     next();
//   } else {
//     res.status(403).json({ message: "Admin access required" });
//   }
// };

module.exports = { protect,};
