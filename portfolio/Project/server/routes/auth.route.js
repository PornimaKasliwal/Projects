const { register, login } = require("../Controllers/auth.controller")


const router = require("express").Router()

router
    .post("/register", register)
    .post("/login", login)

module.exports = router 