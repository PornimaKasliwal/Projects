module.exports = ({
    societyName,
    secretaryName,
    residentName,
    month,
    amount,
    method,
    paymentDate,
    receiptNumber
}) => {

    const formattedDate = new Date(paymentDate).toDateString();
    // Example: "Fri Nov 21 2025"

    return `
<div style="max-width:650px; margin:auto; font-family: Arial, sans-serif; background:#ffffff;
    border-radius:12px; overflow:hidden; box-shadow:0px 4px 12px rgba(0,0,0,0.1);">

    <!-- MOBILE FIX -->
    <div style="width:100%; max-width:100%; display:block;">

    <!-- Header -->
    <div style="background:#38bdf8; padding:20px; text-align:center; color:white;">
        <h2 style="margin:0; font-size:22px;">${societyName}</h2>
        <p style="margin:5px 0 0; font-size:14px;">Maintenance Payment Receipt</p>
    </div>

    <!-- Receipt Info -->
    <div style="padding:20px;">

<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="font-size:14px; border-collapse:collapse;">
    
    <tr>
        <td style="padding:6px 0;">
            <strong>Receipt No:</strong> 
            <span style="color:#333;">${receiptNumber}</span>
        </td>
    </tr>

    <tr>
        <td style="padding:6px 0;">
            <strong>Date:</strong> 
            <span style="color:#333;">${new Date(paymentDate).toDateString()}</span>
        </td>
    </tr>

    <tr>
        <td style="padding:6px 0;">
            <strong>Method:</strong> 
            <span style="color:#333;">${method}</span>
        </td>
    </tr>

</table>

        <hr style="margin:20px 0; border:none; border-top:1px solid #eee;">

        <!-- Details -->
        <p style="font-size:15px; color:#333; margin:8px 0;">
            <strong>Resident Name:</strong> ${residentName}
        </p>

        <p style="font-size:15px; color:#333; margin:8px 0;">
            <strong>Month:</strong> ${month}
        </p>

        <!-- Amount Box -->
        <div style="
            background:#e0f7ff;
            border-left:5px solid #38bdf8;
            padding:12px;
            border-radius:8px;
            margin-top:15px;">
            
            <p style="margin:0; font-size:16px;">
                <strong>Total Amount Paid :</strong> ₹${amount}
            </p>
        </div>

        <p style="margin-top:20px; font-size:14px; color:#444; line-height:20px;">
            Thank you for your payment. This email serves as your official receipt.
        </p>

        <p style="font-size:14px; margin-top:25px; line-height:20px;">
            Regards,<br>
            <strong>${secretaryName}</strong><br>
            <strong>${societyName} Management</strong>
        </p>
    </div>

    <!-- Footer -->
    <div style="background:#f0f9ff; padding:10px; text-align:center; font-size:12px; color:#666;">
        This is an automated email. Please do not reply.
    </div>

    </div>
</div>
`;
};
