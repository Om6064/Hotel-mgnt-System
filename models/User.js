const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");


const userSchema = new mongoose.Schema({
name: String,
email: { type: String, unique: true },
password: String,
role: String,
phone: String,
createdAt: { type: Date, default: Date.now }
});


userSchema.pre("save", async function () {
this.password = await bcrypt.hash(this.password, 10);
});


module.exports = mongoose.model("User", userSchema);