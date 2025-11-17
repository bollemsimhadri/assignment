const express = require("express");
const verifyToken = require("../middlewares/verifyToken");
const { addPassenger, getPassengers } = require("../controllers/passengerController");

const router = express.Router();


router.post("/add", verifyToken, addPassenger);

router.get("/", verifyToken, getPassengers);

module.exports = router;
