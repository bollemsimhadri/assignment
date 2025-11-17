const mongoose = require("mongoose");

const trainSchema = new mongoose.Schema({
    trainNumber: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    source: { type: String, required: true },
    destination: { type: String, required: true },
    departureTime: { type: String, required: true },
    arrivalTime: { type: String, required: true },
    days: [{ type: String }], 
    classes: [
        {
            className: { type: String, required: true },
            totalSeats: { type: Number, required: true },
            availableSeats: { type: Number, required: true }
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model("Train", trainSchema);
