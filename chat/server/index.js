const express= require ('express')
require("dotenv").config()
const cors= require ("cors")
const connectDB =require ('./configs/db.js')
const userRouter= require( './routes/userRoutes.js')

const app = express()
// await connectDB()

// Middleware
app.use(cors())
app.use(express.json())
connectDB()

// Routes
app.get("/", (req,res)=>res.send('Server is Running'))
app.use('/api/user', userRouter)

const PORT = process.env.PORT || 5000

app.listen(PORT, ()=>{
    console.log(`Server is running`);
    
})