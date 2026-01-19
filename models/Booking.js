const mongoose = require("mongoose");


module.exports = mongoose.model("Booking", new mongoose.Schema({
guestId: { type: mongoose.Schema.Types.ObjectId, ref: "Guest" },
roomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },
checkInDate: Date,
checkOutDate: Date,
bookingStatus: String,
totalAmount: Number
}));