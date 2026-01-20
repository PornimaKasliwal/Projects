// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");
// const connectDB = require("./config/db");

// dotenv.config(); // ✅ MUST be first

// const app = express();

// // ✅ BODY PARSERS (VERY IMPORTANT)
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// app.use(cors());

// connectDB();

// const PORT = process.env.PORT || 3000;

// // ✅ ROUTES
// app.use("/api/user", require("./routes/UserRoute"));

// app.get("/", (req, res) => {
//   res.send("WELCOME TO RABBIT API");
// });

// app.listen(PORT, () => {
//   console.log(`SERVER IS RUNNING ON http://localhost:${PORT}`);
// });


const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes")
const productRoutes = require("./routes/productRoutes")

dotenv.config();

const app = express();

// ✅ BODY PARSERS
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// ✅ Connect database
connectDB();

// ✅ Test root
app.get("/", (req, res) => {
  res.send("WELCOME TO RABBIT API");
});

// ✅ Routes
app.use("/api/user",userRoutes);
app.use("/api/products",productRoutes);

// ✅ Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
