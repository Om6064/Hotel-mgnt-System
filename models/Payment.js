const mongoose = require("mongoose");


module.exports = mongoose.model("Payment", new mongoose.Schema({
bookingId: { type: mongoose.Schema.Types.ObjectId, ref: "Booking" },
paymentMethod: String,
amount: Number,
paymentStatus: String,
paymentDate: { type: Date, default: Date.now }
}));