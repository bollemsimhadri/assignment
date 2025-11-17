const PaymentMethod = require("../models/PaymentMethod");

const addPaymentMethod = async (req, res) => {
    try {
        const userId = req.userId;  // coming from verifyToken
        const { methodType, cardNumber, cardHolderName, expiryDate, upiId } = req.body;

        
        if (methodType === "upi" && !upiId) {
            return res.status(400).json({ error: "UPI ID is required" });
        }

        if ((methodType === "credit" || methodType === "debit") && (!cardNumber || !cardHolderName || !expiryDate)) {
            return res.status(400).json({ error: "Card details are required" });
        }

        const paymentMethod = new PaymentMethod({
            userId,
            methodType,
            cardNumber,
            cardHolderName,
            expiryDate,
            upiId
        });

        await paymentMethod.save();
        res.status(200).json({ message: "Payment method added successfully", paymentMethod });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = { addPaymentMethod };
