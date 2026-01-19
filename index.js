require("dotenv").config();
const express = require("express");
const session = require("express-session");
const connectDB = require("./config/db");
const authMiddleWare = require("./middleware/authMiddleWare");
const Room = require("./models/Room");
const Guest = require("./models/Guest");
const Booking = require("./models/Booking");
const Payment = require("./models/Payment");


const app = express();
connectDB();


app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));


app.use(session({ secret: "hotel123", resave: false, saveUninitialized: true }));


app.use("/auth", require("./routes/authRoutes"));
app.use("/rooms", require("./routes/roomRoutes"));
app.use("/guests", require("./routes/guestRoutes"));
app.use("/bookings", require("./routes/bookingRoutes"));
app.use("/payments", require("./routes/paymentRoutes"));


app.get("/", authMiddleWare, async (req, res) => {
  const stats = {
    rooms: await Room.countDocuments(),
    guests: await Guest.countDocuments(),
    bookings: await Booking.countDocuments(),
    payments: await Payment.countDocuments()
  };

  res.render("dashboard", {
    user: req.session.user,
    stats
  });
});


app.listen(process.env.PORT, () => console.log(`Server started on http://localhost:${process.env.PORT}`));