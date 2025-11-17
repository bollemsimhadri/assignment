const mongoose = require("mongoose");

const passengerSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    gender: {
        type: String,
        enum: ["male", "female", "other"],
        required: true
    },
    berthPreference: {
        type: String,
        enum: ["lower", "middle", "upper", "side-lower", "side-upper"],
        required: false
    }
}, { timestamps: true });

module.exports = mongoose.model("Passenger", passengerSchema);
