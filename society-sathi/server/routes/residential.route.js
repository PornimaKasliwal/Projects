const route = require("express").Router()
const residential = require("../controller/residential.controller")
const { secretaryProtected, residentialProtected } = require("../middleware/auth.middleware")

route
    .post("/pay-maintenance", residentialProtected, residential.payMaintenance)
    .get("/get-payment-history", residentialProtected, residential.getPaymentHistory)
    .get("/get-flat-details", residentialProtected, residential.GetFlatDetails)

module.exports = route