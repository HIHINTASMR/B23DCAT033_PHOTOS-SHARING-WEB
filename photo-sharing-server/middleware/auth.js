function requireLogin(req, res, next) {
  if (!req.session.user_id) return res.status(401).send({ message: "Unauthorized" });
  next();
}

module.exports = requireLogin;