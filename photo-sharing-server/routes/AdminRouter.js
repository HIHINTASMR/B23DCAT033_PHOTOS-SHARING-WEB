const express = require("express");
const User = require("../db/userModel");
const router = express.Router();

router.post("/login", async (req, res) => {
  const user = await User.findOne({ login_name: req.body.login_name });
  if (!user || user.password !== req.body.password)
    return res.status(400).send("Invalid login");
  req.session.user_id = user._id;
  res.send({ _id: user._id, first_name: user.first_name, last_name: user.last_name, login_name: user.login_name });
});

router.get("/check", async (req, res) => {
  if (!req.session.user_id) return res.status(401).send("Not logged in");
  const user = await User.findById(req.session.user_id);
  if (!user) return res.status(401).send("Not logged in");
  res.send({ _id: user._id, first_name: user.first_name, last_name: user.last_name, login_name: user.login_name });
});

router.post("/logout", (req, res) => {
  if (!req.session.user_id) return res.status(400).send("Not logged in");
  req.session.destroy(() => res.send({}));
});

module.exports = router;