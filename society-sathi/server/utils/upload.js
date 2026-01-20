const multer = require("multer")

const societyGallery = multer({ storage: multer.diskStorage({}) }).fields([
    {
        name: "societyImage",
        maxCount: 5
    },
    {
        name: "secretaryProfile",
        maxCount: 1
    },
])
const residentialImage = multer({ storage: multer.diskStorage({}) }).single("residentialProfile")
const securityGuardImage = multer({ storage: multer.diskStorage({}) }).single("securityGuardProfile")

module.exports = { societyGallery, residentialImage, securityGuardImage }