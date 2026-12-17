const express = require("express");
const Photo = require("../db/photoModel");
const router = express.Router();
const User = require("../db/userModel");
const requireLogin = require("../middleware/auth");
const multer = require("multer");
const upload = multer({ storage: multer.diskStorage({
  destination: "images",
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
})});

router.post("/commentsOfPhoto/:photo_id", requireLogin, async (req, res) => {
  const { comment } = req.body;
  if (!comment || !comment.trim()) return res.status(400).send("Empty comment");
  const photo = await Photo.findById(req.params.photo_id);
  if (!photo) return res.status(400).send("Bad photo id");
  photo.comments.push({ comment, date_time: new Date(), user_id: req.session.user_id });
  await photo.save();
  res.send(photo);
});

router.get("/commentsOfUser/:userId", requireLogin, async (request, response) => {
  try {
    const user = await User.findById(request.params.userId);
    if (!user) return response.status(400).send({ message: "Invalid user id" });
    const photos = await Photo.find({ "comments.user_id": user._id }, "file_name user_id comments");
    const list = [];
    photos.forEach((p) => p.comments.forEach((c) => {
      if (String(c.user_id) !== String(user._id)) return;
      list.push({
        _id: c._id,
        comment: c.comment,
        date_time: c.date_time,
        photo: { _id: p._id, file_name: p.file_name, user_id: p.user_id },
      });
    }));
    response.send(list);
  } catch (error) {
    return response.status(400).send({ message: "Invalid user id" });
  }
});

router.post("/photos/new", requireLogin, upload.single("photo"), async (req, res) => {
  if (!req.file) return res.status(400).send("No file");
  const photo = await Photo.create({ file_name: req.file.filename, date_time: new Date(), user_id: req.session.user_id });
  res.send(photo);
});

router.get(["/user/:userId/photos", "/photosOfUser/:userId"], requireLogin, async (request, response) => {
  try {
    const user = await User.findById(request.params.userId);
    if (!user) return response.status(400).send({ message: "Invalid user id" });
    const userPhotos = await Photo.find({ user_id: user._id });
    const ids = [...new Set(userPhotos.flatMap(p => p.comments.map(c => String(c.user_id))))];
    const users = await User.find({ _id: { $in: ids } }, "_id first_name last_name");
    const map = Object.fromEntries(users.map(u => [String(u._id), u]));
    response.send(userPhotos.map(p => ({
        _id: p._id, user_id: p.user_id, file_name: p.file_name, date_time: p.date_time,
        comments: p.comments.map(c => ({
        _id: c._id,
        comment: c.comment,
        date_time: c.date_time,
        user: map[String(c.user_id)] || null,
        })),
    })));
  } catch (error) {
    return response.status(400).send({ message: "Invalid user id" });
  }
});


module.exports = router;
