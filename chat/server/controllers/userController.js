// // import User from "../models/User.js";
// // import jwt from 'jsonwebtoken'
// // import bcrypt from "bcryptjs";


// // // Generate JWT
// // const generateToken = (id)=>{
// //     return jwt.sign({id},process.env.JWT_KEY, {
// //         expiresIn:"50d"
// //     })
// // }

// // // API to register user 
// // export const registerUser = async (req, res)=>{
// //     const {name, email, mobile, password} = req.body;

// //     try {
// //         const userExists = await User.findOne({email})

// //         if(userExists){
// //             return res.json({success:false, message:"User already exists"})
// //         }
// //         const user = await User.create({name,email,mobile,password})

// //         const token = generateToken (user._id)
// //         res.json({success:true, token})
// //     } catch (error) {
// //         return res.json({success:false, message:error.message})
// //     }
// // }

// // // API Login user
// // export const loginUser = async (req, res)=>{
// //     const {email,password} = req.body
// //     try {
// //          const user = await User.findOne({email})
// //          if(user){
// //             const  isMatch = await bcrypt.compare(password, user.password)
// //             if(isMatch){
// //                 const token = generateToken(user._id);
// //                 return  res.json({success:true, token})
// //             }
// //          }
// //          return res.json({success:false, message:"Invalid email or password"})

// //     } catch (error) {
// //         return res.json({success:false, message:error.message})
// //     }
// // }

// // // API to get user data
// // export const getUser= async (req, res)=>{
// //     try {
// //         const user = req.user;
// //         returnres.json({success:true, user})
// //     } catch (error) {
// //          return res.json({success:false, message:error.message})
// //     }
// // }


// //  import User from "../models/User.js";
// const  User = require("../models/User")
// const jwt ="jsonwebtoken";
// const bcrypt ="bcryptjs";

// // Generate JWT
// const generateToken = (id) => {
//   return jwt.sign({ id }, process.env.JWT_KEY, {
//     expiresIn: "50d",
//   });
// };

// // Register
// export const registerUser = async (req, res) => {
//   const { name, email, mobile, password } = req.body;

//   try {
//     const userExists = await User.findOne({ email });

//     if (userExists) {
//       return res.status(400).json({
//         success: false,
//         message: "User already exists",
//       });
//     }

//     const user = await User.create({
//       name,
//       email,
//       mobile,
//       password,
//     });

//     const token = generateToken(user._id);

//     res.status(201).json({
//       success: true,
//       token,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // Login
// export const loginUser = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const user = await User.findOne({ email });

//     if (user && (await bcrypt.compare(password, user.password))) {
//       const token = generateToken(user._id);
//       return res.json({ success: true, token });
//     }

//     res.status(401).json({
//       success: false,
//       message: "Invalid email or password",
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // Get User
// export const getUser = async (req, res) => {
//   try {
//     res.json({
//       success: true,
//       user: req.user,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };




const asyncHandler = require("express-async-handler") ;
const jwt = require("jsonwebtoken") ;
const bcrypt = require("bcryptjs") ;
const User = require("../models/User")


// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_KEY, {
    expiresIn: "50d",
  });
};


export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, mobile, password } = req.body;

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  const user = await User.create({
    name,
    email,
    mobile,
    password,
  });

  res.status(201).json({
    success: true,
    token: generateToken(user._id),
  });
});


export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.json({
    success: true,
    token: generateToken(user._id),
  });
});


export const getUser = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

