const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const router = express.Router();

// SIGNUP PAGE
router.get("/signup", (req, res) => {
  res.render("auth/signup", { error: null });
});

// SIGNUP HANDLE
router.post("/signup", async (req, res) => {
  const { name, email, password, role, phone } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.render("auth/signup", { error: "Email already exists" });
  }

  await User.create({ name, email, password, role, phone });

  res.redirect("/auth/login");
});

// LOGIN PAGE
router.get("/login", (req, res) => {
  res.render("auth/login", { error: null });
});

// LOGIN HANDLE
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.render("auth/login", { error: "Invalid email or password" });
  }

  req.session.user = user;
  res.redirect("/");
});

router.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/auth/login");
});

module.exports = router;
