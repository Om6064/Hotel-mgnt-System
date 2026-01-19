const express = require("express");
const Guest = require("../models/Guest");
const auth = require("../middleware/authMiddleWare");
const router = express.Router();


router.get("/", auth, async (req, res) => {
  const guests = await Guest.find();
  res.render("guests", { 
    guests, 
    user: req.session.user 
  });
});;


router.post("/add", auth, async (req, res) => {
await Guest.create(req.body);
res.redirect("/guests");
});


router.get("/delete/:id", auth, async (req, res) => {
await Guest.findByIdAndDelete(req.params.id);
res.redirect("/guests");
});


module.exports = router;