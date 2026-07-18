const express = require("express");

const app = express();

app.use(express.json());

app.use("/api/razorpay", require("./modules/razorpay"));

module.exports = app;