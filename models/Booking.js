const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    trainId: { type: mongoose.Schema.Types.ObjectId, ref: "Train", required: true },
    passengers: [
        {
            name: { type: String, required: true },
            age: { type: Number, required: true },
            gender: { type: String, enum: ["male", "female", "other"], required: true },
            berthPreference: { type: String, required: false }
        }
    ],
    travelDate: { type: String, required: true },
    classType: { type: String, required: true },
    status: { type: String, enum: ["Booked", "Cancelled"], default: "Booked" },
    paymentMethod: { type: String, required: false },
    bookingTime: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);
