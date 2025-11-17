const express = require("express");
const mongoose = require("mongoose");
const dotEnv = require("dotenv");
const userRoutes = require("./routes/userRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const cors = require("cors");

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

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
