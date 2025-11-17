const Passenger = require("../models/Passenger");

// Add passenger
const addPassenger = async (req, res) => {
    const userId = req.userId; // from verifyToken
    const { name, age, gender, berthPreference } = req.body;

    try {
        const passenger = new Passenger({
            userId,
            name,
            age,
            gender,
            berthPreference
        });

        await passenger.save();
        res.status(200).json({ message: "Passenger added successfully", passenger });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// Get all passengers for logged-in user
const getPassengers = async (req, res) => {
    try {
        const passengers = await Passenger.find({ userId: req.userId });
        res.status(200).json({ passengers });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = { addPassenger, getPassengers };
