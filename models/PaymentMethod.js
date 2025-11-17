const mongoose = require("mongoose");

const paymentMethodSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    methodType: {
        type: String,
        enum: ["debit", "credit", "upi"],
        required: true
    },

    cardNumber: {
        type: String,
        required: false
    },

    cardHolderName: {
        type: String,
        required: false
    },

    expiryDate: {
        type: String,
        required: false
    },

    upiId: {
        type: String,
        required: false
    }
});

module.exports = mongoose.model("PaymentMethod", paymentMethodSchema);
