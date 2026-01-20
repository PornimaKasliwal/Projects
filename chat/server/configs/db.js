// import mongoose, { mongo } from "mongoose";

// const connectDB = async()=>{
//     try {
//     mongoose.connection.on('connected', ()=>console.log('Database connected'))
//         await mongoose.connect(`${process.env.MONGO_URI}/quickgpt`)
//     } catch (error) {
//         console.log(error.message);
        
//     }
// }

// export default connectDB

const mongoose =require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB error:", error);
    process.exit(1);
  }
};

export default connectDB;
