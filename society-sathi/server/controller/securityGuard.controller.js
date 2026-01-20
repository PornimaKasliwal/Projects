const asyncHandler = require("express-async-handler")
const GuestInformation = require("../models/security-guard/GuestInformation");
const Residential = require("../models/auth/Residential");
const visitorTemplate = require("../utils/visitorTemplate");
const Secretary = require("../models/auth/Secretary");
const { sendEmail } = require("../utils/email");

exports.guestInformation = asyncHandler(async (req, res) => {
    const { guestName, mobileNumber, residentId, vehicleNumber, inTime, outTime } = req.body;

    const resident = await Residential.findById(residentId);

    if (!resident) return res.status(404).json({ message: "Resident not found" });

    await GuestInformation.create({
        guestName,
        mobileNumber: Number(mobileNumber),
        residentId,
        vehicleNumber,
        inTime: new Date(inTime),
        outTime: outTime ? new Date(outTime) : null
    });

    const secretary = await Secretary.findById(resident.secretaryId);

    if (!secretary) return res.status(404).json({ message: "Secretary not found" });

    const formatOnlyTime = (date) =>
        new Date(date).toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
            timeZone: "Asia/Kolkata"
        });

    const html = visitorTemplate({
        societyName: secretary.societyName,
        secretaryName: secretary.secretaryName,
        residentName: resident.name,
        guestName,
        flatNumber: resident.flatNumber,
        wing: resident.wing,
        vehicleNumber,
        inTime: formatOnlyTime(new Date()),
        outTime: outTime ? formatOnlyTime(outTime) : null
    });

    await sendEmail({
        to: resident.email,
        subject: "Visitor Entry Notification",
        message: html
    });

    res.status(201).json({ message: "Guest Information Added Successfully" });
});

exports.GetAllResidential = asyncHandler(async (req, res) => {
    const guard = req.securityGuard;

    const result = await Residential.find({
        secretaryId: guard.secretaryId
    });

    res.json({
        message: "Get All Residential Successfully",
        result
    });
});
