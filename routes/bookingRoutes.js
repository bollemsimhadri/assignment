const express = require("express");
const verifyToken = require("../middlewares/verifyToken");
const { bookTicket, getBookings } = require("../controllers/bookingController");

const router = express.Router();

// Book ticket
router.post("/book", verifyToken, bookTicket);

// Get user's bookings
router.get("/", verifyToken, getBookings);

module.exports = router;
