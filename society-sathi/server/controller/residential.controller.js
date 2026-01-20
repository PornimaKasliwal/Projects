// const asyncHandler = require("express-async-handler")
// const Payment = require("../models/Payment");
// const Maintenance = require("../models/secretary/Maintenance");
// const Secretary = require("../models/auth/Secretary");
// const { sendEmail } = require("../utils/email");
// const maintenanceReceipt = require("../utils/maintenanceReceipt");
// const Residential = require("../models/auth/Residential");

// exports.payMaintenance = asyncHandler(async (req, res) => {
//     const { amountPaid, paymentDate, method } = req.body;

//     const currentMonth = `${new Date().toLocaleString("default", { month: "long" })}-${new Date().getFullYear()}`;

//     const resident = req.residential;

//     const maintenance = await Maintenance.findOne({
//         month: currentMonth,
//         secretaryId: resident.secretaryId
//     });

//     if (!maintenance) {
//         return res.status(404).json({ message: "No maintenance found for current month" });
//     }

//     if (Number(amountPaid) !== maintenance.amount) {
//         return res.status(400).json({
//             message: `Invalid amount. You must pay exactly ₹${maintenance.amount}`
//         });
//     }

//     const alreadyPaid = await Payment.findOne({
//         residentId: req.residential,
//         maintenanceId: maintenance._id,
//         status: "Paid"
//     });

//     if (alreadyPaid) {
//         return res.status(401).json({ message: "You have already paid maintenance for this month" });
//     }

//     const newPayment = await Payment.create({
//         secretaryId: resident.secretaryId,
//         maintenanceId: maintenance._id,
//         residentId: req.residential,
//         amountPaid,
//         paymentDate,
//         method,
//         status: method === "Cash" ? "Paid" : "Pending"
//     });

//     const secretary = await Secretary.findById(resident.secretaryId);

//     const html = maintenanceReceipt({
//         societyName: secretary.societyName,
//         secretaryName: secretary.secretaryName,
//         residentName: resident.name,
//         month: maintenance.month,
//         amount: newPayment.amountPaid,
//         method: newPayment.method,
//         paymentDate: newPayment.paymentDate,
//         receiptNumber: newPayment._id
//     });

//     await sendEmail({
//         to: resident.email,
//         subject: "Maintenance Payment Receipt",
//         message: html
//     });

//     res.status(201).json({ message: "Maintenance Payment successfully" });
// });

// exports.getPaymentHistory = asyncHandler(async (req, res) => {
//     const result = await Payment.find({ residentId: req.residential }).sort({ paymentDate: -1 })
//     res.json({ message: "Get All Payment History Successfully", result })
// })

// exports.GetFlatDetails = asyncHandler(async (req, res) => {
//     const result = await Residential.find({ _id: req.residential })
//         .select("flatNumber floor wing secretaryId")
//         .populate("secretaryId", "societyName societyAddress societyImage name mobile secretaryProfile")
//     res.json({ message: "Get Flat Details Successfully", result })
// })

const asyncHandler = require("express-async-handler")
const Payment = require("../models/Payment");
const Maintenance = require("../models/secretary/Maintenance");
const Secretary = require("../models/auth/Secretary");
const { sendEmail } = require("../utils/email");
const maintenanceReceipt = require("../utils/maintenanceReceipt");
const Residential = require("../models/auth/Residential");

exports.payMaintenance = asyncHandler(async (req, res) => {
    const { amountPaid, paymentDate, method } = req.body;

    const currentMonth = `${new Date().toLocaleString("default", { month: "long" })}-${new Date().getFullYear()}`;

    const resident = req.residential;

    const maintenance = await Maintenance.findOne({
        month: currentMonth,
        secretaryId: resident.secretaryId
    });

    if (!maintenance) {
        return res.status(404).json({ message: "No maintenance found for current month" });
    }

    if (Number(amountPaid) !== maintenance.amount) {
        return res.status(400).json({
            message: `Invalid amount. You must pay exactly ₹${maintenance.amount}`
        });
    }

    const alreadyPaid = await Payment.findOne({
        residentId: resident._id,          // FIXED
        maintenanceId: maintenance._id,
        status: "Paid"
    });

    if (alreadyPaid) {
        return res.status(401).json({ message: "You have already paid maintenance for this month" });
    }

    const newPayment = await Payment.create({
        secretaryId: resident.secretaryId,
        maintenanceId: maintenance._id,
        residentId: resident._id,          // FIXED
        amountPaid,
        paymentDate,
        method,
        status: method === "Cash" ? "Paid" : "Pending"
    });

    const secretary = await Secretary.findById(resident.secretaryId);

    const html = maintenanceReceipt({
        societyName: secretary.societyName,
        secretaryName: secretary.secretaryName,
        residentName: resident.name,
        month: maintenance.month,
        amount: newPayment.amountPaid,
        method: newPayment.method,
        paymentDate: newPayment.paymentDate,
        receiptNumber: newPayment._id
    });

    await sendEmail({
        to: resident.email,
        subject: "Maintenance Payment Receipt",
        message: html
    });

    res.status(201).json({ message: "Maintenance Payment successfully" });
});

exports.getPaymentHistory = asyncHandler(async (req, res) => {
    const result = await Payment.find({
        residentId: req.residential._id   // FIXED
    }).sort({ paymentDate: -1 });

    res.json({ message: "Get All Payment History Successfully", result });
});

exports.GetFlatDetails = asyncHandler(async (req, res) => {
    const result = await Residential.find({
        _id: req.residential._id          // FIXED
    })
        .select("flatNumber floor wing secretaryId")
        .populate("secretaryId", "societyName societyAddress societyImage name mobile secretaryProfile")

    res.json({ message: "Get Flat Details Successfully", result });
});
