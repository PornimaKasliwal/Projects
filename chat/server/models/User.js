const mongoose = require ('mongoose')

module.exports = mongoose.model("quickChat", new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true }, 
  mobile: { type: String, required: true },
  password: { type: String, required: true },
  credits: { type: Number, default: 20 },
}))

