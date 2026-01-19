const mongoose = require("mongoose");


module.exports = mongoose.model("Guest", new mongoose.Schema({
name: String,
email: String,
phone: String,
address: String,
idProof: String,
createdAt: { type: Date, default: Date.now }
}));