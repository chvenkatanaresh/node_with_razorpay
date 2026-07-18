const express = require("express");
const router = express.Router();

const razorpayController = require("../controllers/razorpay.controller");

router.post(
    "/accounts",
    razorpayController.createLinkedAccount
);

module.exports = router;