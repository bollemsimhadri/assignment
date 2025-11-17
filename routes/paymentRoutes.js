const express = require("express");
const verifyToken = require("../middlewares/verifyToken");
const { addPaymentMethod } = require("../controllers/paymentController");

const router = express.Router();

router.post("/add", verifyToken, addPaymentMethod);

module.exports = router;
