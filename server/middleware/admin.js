module.exports = (req, res, next) => {
    if (req.user.name !== "admin") {
      return res.status(403).json({ message: "Admin access required" });
    }
    next();
  };
  