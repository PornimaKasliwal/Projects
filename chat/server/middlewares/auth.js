// // import jwt from "jsonwebtoken"
// // import User from "../models/User.js";

// // export const protect = async(req,res,next)=>{
// // let token = req.headers.authorization;

// // try {
// //     const decoded = jwt.verify(token, process.env.JWT_KEY)
// //     const userId = decoded.id

// //     const user = await User.findById(userId)
// //     if(!user){
// //         return res.json({success:false, message:"Not autorized , user not found"})
// //     }

// //     req.user = user;
// //     next()
// // } catch (error) {
// //     res.status(401).json({message:"Not autorized, token failed"})
// // }
// // }

// // import jwt from "jsonwebtoken";
// // import User from "../models/User.js";

// // export const protect = async (req, res, next) => {
// //   let token;

// //   // Check header
// //   if (
// //     req.headers.authorization &&
// //     req.headers.authorization.startsWith("Bearer")
// //   ) {
// //     try {
// //       token = req.headers.authorization.split(" ")[1];

// //       const decoded = jwt.verify(token, process.env.JWT_KEY);

// //       req.user = await User.findById(decoded.id).select("-password");

// //       if (!req.user) {
// //         return res.status(401).json({
// //           success: false,
// //           message: "Not authorized, user not found",
// //         });
// //       }

// //       next();
// //     } catch (error) {
// //       return res.status(401).json({
// //         success: false,
// //         message: "Not authorized, token failed",
// //       });
// //     }
// //   } else {
// //     return res.status(401).json({
// //       success: false,
// //       message: "Not authorized, no token",
// //     });
// //   }
// // };


// import jwt from "jsonwebtoken";
// import User from "../models/User.js";

// export const protect = async (req, res, next) => {
//   // try {
//     if (
//       !req.headers.authorization ||
//       !req.headers.authorization.startsWith("Bearer")
//     ) {
//       return res.status(401).json({
//         success: false,
//         message: "Not authorized, no token",
//       });
//     }

//     const token = req.headers.authorization.split(" ")[1];
//     const decoded = jwt.verify(token, process.env.JWT_KEY);

//     const user = await User.findById(decoded.id).select("-password");

//     if (!user) {
//       return res.status(401).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     req.user = user;
//     next();
//   } catch (err) {
//     return res.status(401).json({
//       success: false,
//       message: "Token failed",
//     });
//   }
// };
const asyncHandler= require ("express-async-handler");
const jwt= require ("jsonwebtoken");
const User= require ("../models/User.js");

export const protect = asyncHandler(async (req, res, next) => {
  if (
    !req.headers.authorization ||
    !req.headers.authorization.startsWith("Bearer")
  ) {
    res.status(401);
    throw new Error("Not authorized, no token");
  }

  const token = req.headers.authorization.split(" ")[1];
  const decoded = jwt.verify(token, process.env.JWT_KEY);

  const user = await User.findById(decoded.id).select("-password");

  if (!user) {
    res.status(401);
    throw new Error("User not found");
  }

  req.user = user;
  next();
});
