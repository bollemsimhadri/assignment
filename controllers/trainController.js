const Train = require("../models/Train");


const addTrain = async (req, res) => {
    const { trainNumber, name, source, destination, departureTime, arrivalTime, days, classes } = req.body;
    try {
        const train = new Train({
            trainNumber,
            name,
            source,
            destination,
            departureTime,
            arrivalTime,
            days,
            classes
        });

        await train.save();
        res.status(200).json({ message: "Train added successfully", train });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// Search Trains
const searchTrains = async (req, res) => {
    const { source, destination, date } = req.query;
    try {
        const trainList = await Train.find({
            source,
            destination,
            days: { $in: [new Date(date).toLocaleString('en-US', { weekday: 'short' })] }
        });
        res.status(200).json({ trains: trainList });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = { addTrain, searchTrains };
