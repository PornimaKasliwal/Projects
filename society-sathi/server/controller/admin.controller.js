const asyncHandler = require("express-async-handler")
const bcrypt = require("bcryptjs")
const Secretary = require("../models/auth/Secretary")


exports.societyDetails = asyncHandler(async (req, res) => {
    const result = await Secretary.find()
    res.json({ message: "Fetch All Details Successfully", result })
})

exports.updateSecretaryAccess = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { isActive } = req.body;

    const result = await Secretary.findById(id);

    if (!result) {
        return res.status(404).json({ message: "Secretary not found" });
    }

    result.isActive = isActive;
    await result.save();

    res.json({
        message: `Secretary ${isActive ? "enabled" : "disabled"} successfully`,
        result
    });
});
