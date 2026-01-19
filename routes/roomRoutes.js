const express = require("express");
const Room = require("../models/Room");
const auth = require("../middleware/authMiddleWare");
const router = express.Router();


router.get("/", auth, async (req, res) => {
const rooms = await Room.find();
res.render("rooms", { rooms });
});


router.post("/add", auth, async (req, res) => {
await Room.create(req.body);
res.redirect("/rooms");
});


router.get("/delete/:id", auth, async (req, res) => {
await Room.findByIdAndDelete(req.params.id);
res.redirect("/rooms");
});


module.exports = router;