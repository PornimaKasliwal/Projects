// import express from "express"
// import { getUser, loginUser, registerUser } from "../controllers/userController.js";
// import { protect } from "../middlewares/auth.js";

// const userRouter = express.Router();

// userRouter.post('/register', registerUser)
// userRouter.post('/login', loginUser)
// // userRouter.get('/data',protect, getUser)
// userRouter.get("/data", protect, getUser);


// export default userRouter

const express= require("express") ;
const { getUser, loginUser, registerUser }= require("../controllers/userController.js") ;
const { protect }=  require("../middlewares/auth.js") ;

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

// ✅ correct usage
userRouter.get("/data", protect, getUser);

export default userRouter;
