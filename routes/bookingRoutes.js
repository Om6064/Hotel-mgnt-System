const express = require("express");
const Booking = require("../models/Booking");
const Guest = require("../models/Guest");
const Room = require("../models/Room");
const auth = require("../middleware/authMiddleWare");
const router = express.Router();

/* ============================
   GET ALL BOOKINGS PAGE
============================ */
router.get("/", auth, async (req, res) => {
  try {
    const bookings = await Booking.find().populate("guestId roomId");
    const guests = await Guest.find();

    // IMPORTANT FIX: show rooms that are Available OR missing status
    const rooms = await Room.find({
      $or: [
        { status: "Available" },
        { status: { $exists: false } }
      ]
    });

    res.render("bookings", {
      bookings,
      guests,
      rooms,
      user: req.session.user
    });

  } catch (err) {
    console.log("Booking Page Error:", err);
    res.send("Error loading booking page");
  }
});

/* ============================
   ADD NEW BOOKING
============================ */
router.post("/add", auth, async (req, res) => {
  try {
    const { guestId, roomId, checkInDate, checkOutDate, totalAmount } = req.body;

    // Safety check: room must still be available
    const room = await Room.findById(roomId);

    if (!room || room.status === "Booked") {
      return res.send("Room already booked. Refresh and try again.");
    }

    const booking = await Booking.create({
      guestId,
      roomId,
      checkInDate,
      checkOutDate,
      bookingStatus: "Booked",
      totalAmount
    });

    await Room.findByIdAndUpdate(roomId, { status: "Booked" });

    res.redirect("/bookings");

  } catch (err) {
    console.log("Add Booking Error:", err);
    res.send("Error creating booking");
  }
});

/* ============================
   CHECKOUT BOOKING
============================ */
router.get("/checkout/:id", auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.redirect("/bookings");
    }

    booking.bookingStatus = "Checked-Out";
    await booking.save();

    await Room.findByIdAndUpdate(booking.roomId, {
      status: "Available"
    });

    res.redirect("/bookings");

  } catch (err) {
    console.log("Checkout Error:", err);
    res.send("Error during checkout");
  }
});

module.exports = router;
