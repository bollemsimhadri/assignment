const express = require("express");
const mongoose = require("mongoose");
const dotEnv = require("dotenv");
const cors = require("cors");

// Routes (comment out passengerRoutes for now)
const userRoutes = require("./routes/userRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const trainRoutes = require("./routes/trainRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
 const passengerRoutes = require("./routes/passengerRoutes"); // Comment this out

dotEnv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(cors());

// Database
mongoose.connect(process.env.MY_URL)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log("MongoDB Error:", err));

// Routes
app.get("/", (req, res) => {
    res.send("Backend is working");
});

app.use("/user", userRoutes);
app.use("/payment", paymentRoutes);
app.use("/train", trainRoutes);
app.use("/booking", bookingRoutes);
app.use("/passenger", passengerRoutes); // Comment this out

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});