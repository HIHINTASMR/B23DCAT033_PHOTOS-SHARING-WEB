const express = require("express");
const User = require("../db/userModel");
const Photo = require("../db/photoModel");
const router = express.Router();
const requireLogin = require("../middleware/auth");

router.post("/", async (req, res) => {
  const { login_name, password, first_name, last_name } = req.body;
  if (!login_name || !password || !first_name || !last_name)
    return res.status(400).send("Missing required fields");
  if (await User.findOne({ login_name })) return res.status(400).send("Login name exists");
  const user = await User.create(req.body);
  res.send({ _id: user._id, login_name: user.login_name });
});

router.get("/list", requireLogin, async (request, response) => {
  const userlist = await User.find({}, "_id first_name last_name");
  response.send(userlist);
});
router.get("/stats", requireLogin, async (request, response) => {
  const photos = await Photo.find({}, "user_id comments.user_id");
  const stats = {};
  const bump = (id, key) => {
    const k = String(id);
    stats[k] = stats[k] || { photoCount: 0, commentCount: 0 };
    stats[k][key] += 1;
  };
  photos.forEach((p) => {
    bump(p.user_id, "photoCount");
    p.comments.forEach((c) => bump(c.user_id, "commentCount"));
  });
  response.send(stats);
});

router.get("/:userId", requireLogin, async (request, response) => {
  try {
    const userDetail = await User.findById(request.params.userId, "_id first_name last_name location description occupation");
    if (!userDetail) return response.status(400).send({ message: "User not found" });
    response.send(userDetail);
  } catch (error) {
    return response.status(400).send({ message: "Invalid user id" });
  }
})

module.exports = router;