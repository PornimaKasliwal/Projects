// exports.register = async (req, res) => {
//     const result = await User.findOne({ email: req.body.email })
//     if (result) {
//         return res.status(401).json({ message: " email already exist" })
//     }

//     const x = await bcrypt.hash(req.body.password, 10)
//     await User.create({ ...req.body, password: x })
//     res.json({ message: "register success" })
// }


const Register = require("../model/Register")
const bcrypt = require("bcryptjs")

// exports.register = async (req, res) => {
//     const result = await Register.findOne({ email: req.body.email })
//     if (result) {
//         return res.status(401).json({ message: "email already exist" })
//     }
//     const x = await bcrypt.hash({ ...req.body, password: x })
//     res.json({ message: "register success" })
// }
exports.register = async (req, res) => {

    const { name, email, mobile, password } = req.body

    const result = await Register.findOne({ email })

    if (result) {
        return res.status(401).json({ message: "email already exist" })
    }

    const hash = await bcrypt.hash(password, 10)

    await Register.create({ name, email, mobile, password: hash })

    res.json({ message: "register success" })
}


exports.login = async (req, res) => {
    const { email, password } = req.body
    const result = await Register.findOne({ email })
    if (!result) {
        returnres.status(401).json({ message: "email not registerwith us" })
    }
    const verify = await bcrypt.compare(password, result.password)
    if (!verify) {
        return res.status(401).json({ message: "invalide password" })
    }
    res.json({ message: "login success" })
}