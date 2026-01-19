const mongoose = require("mongoose");


module.exports = mongoose.model("Room", new mongoose.Schema({
roomNumber: Number,
roomType: String,
pricePerNight: Number,
capacity: Number,
status: String,
description: String
}));