const express = require("express");
const verifyToken = require("../middlewares/verifyToken");
const { addTrain, searchTrains } = require("../controllers/trainController");

const router = express.Router();


// Admin adds train
router.post("/add", verifyToken, addTrain);


// Search trains
router.get("/search", searchTrains);

module.exports = router;
