const express = require("express");
const Payment = require("../models/Payment");
const Booking = require("../models/Booking");
const auth = require("../middleware/authMiddleWare");
const router = express.Router();


router.get("/", auth, async (req, res) => {
  const payments = await Payment.find().populate({
    path: "bookingId",
    populate: ["guestId", "roomId"]
  });

  const bookings = await Booking.find({ bookingStatus: "Checked-Out" })
    .populate("guestId roomId");

  res.render("payments", {
    payments,
    bookings,
    user: req.session.user
  });
});


router.post("/add", auth, async (req, res) => {
await Payment.create(req.body);
res.redirect("/payments");
});


module.exports = router;