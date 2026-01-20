const asyncHandler = require("express-async-handler")
const Maintenance = require("../models/secretary/Maintenance")
const Payment = require("../models/Payment")
const Residential = require("../models/auth/Residential")
const { sendEmail } = require("../utils/email")
const maintenanceTemplate = require("../utils/maintenanceTemplate");
const Secretary = require("../models/auth/Secretary")
const Event = require("../models/secretary/Event")
const eventTemplate = require("../utils/eventTemplate")

exports.getAllResidents = asyncHandler(async (req, res) => {
    const result = await Residential.find({ secretaryId: req.secretary })
    res.json({ message: "Fetch All Residents Successfully", result })
})

exports.createMaintenance = asyncHandler(async (req, res) => {
    const { month, amount, dueDate, description } = req.body;

    await Maintenance.create({
        secretaryId: req.secretary,
        month,
        amount,
        dueDate,
        description
    });

    const residents = await Residential.find({ secretaryId: req.secretary });

    const secretary = await Secretary.findById(req.secretary);

    for (const user of residents) {

        const html = maintenanceTemplate({
            societyName: secretary.societyName,
            secretaryName: secretary.secretaryName,
            name: user.name,
            month,
            amount,
            dueDate
        });

        await sendEmail({
            to: user.email,
            subject: "Maintenance Reminder",
            message: html
        });
    }

    res.status(201).json({ message: "Maintenance Created & Email Sent" });
});

exports.getAllMaintenance = asyncHandler(async (req, res) => {
    const result = await Maintenance.find({ secretaryId: req.secretary }).sort({ date: -1 })
    res.json({ message: "Get All Maintenance History Successfully", result })
})

exports.getAllPaymentHistory = asyncHandler(async (req, res) => {
    const result = await Payment.find({ secretaryId: req.secretary }).sort({ paymentDate: -1 })
    res.json({ message: "Get All Payment History Successfully", result })
})

exports.addEvent = asyncHandler(async (req, res) => {
    const { title, description, date } = req.body
    await Event.create({ secretaryId: req.secretary, title, description, date })

    const residents = await Residential.find({ secretaryId: req.secretary });

    const secretary = await Secretary.findById(req.secretary);

    for (const user of residents) {

        const html = eventTemplate({
            societyName: secretary.societyName,
            secretaryName: secretary.secretaryName,
            name: user.name,
            title,
            description,
            date
        });

        await sendEmail({
            to: user.email,
            subject: "UP Comming Event",
            message: html
        });
    }
    res.status(201).json({ message: "Add Event Successfully" })
})

exports.getAllEvents = asyncHandler(async (req, res) => {
    const result = await Event.find({ secretaryId: req.secretary }).sort({ date: -1 })
    res.json({ message: "Get All Event Successfully", result })
})