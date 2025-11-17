const Booking = require("../models/Booking");
const Train = require("../models/Train");

// Book ticket
const bookTicket = async (req, res) => {
    const userId = req.userId;
    const { trainId, passengers, travelDate, classType, paymentMethod } = req.body;

    try {
        const train = await Train.findById(trainId);
        if (!train) return res.status(404).json({ error: "Train not found" });

        // Check class availability
        const trainClass = train.classes.find(c => c.className === classType);
        if (!trainClass) return res.status(400).json({ error: "Class not found" });
        if (trainClass.availableSeats < passengers.length) return res.status(400).json({ error: "Not enough seats available" });

        // Reduce seats
        trainClass.availableSeats -= passengers.length;
        await train.save();

        const booking = new Booking({
            userId,
            trainId,
            passengers,
            travelDate,
            classType,
            paymentMethod
        });

        await booking.save();
        res.status(200).json({ message: "Booking successful", booking });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// Get user's bookings
const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.userId }).populate("trainId");
        res.status(200).json({ bookings });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = { bookTicket, getBookings };
