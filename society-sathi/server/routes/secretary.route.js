const route = require("express").Router()
const secretary = require("../controller/secretary.controller")
const { secretaryProtected } = require("../middleware/auth.middleware")

route
    .get("/get-all-residents", secretaryProtected, secretary.getAllResidents)
    .post("/create-maintenance", secretaryProtected, secretary.createMaintenance)
    .get("/get-all-maintenance", secretaryProtected, secretary.getAllMaintenance)
    .get("/get-all-payment", secretaryProtected, secretary.getAllPaymentHistory)
    .post("/add-event", secretaryProtected, secretary.addEvent)
    .get("/get-all-event", secretaryProtected, secretary.getAllEvents)

module.exports = route