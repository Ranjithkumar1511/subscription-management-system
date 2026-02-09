const express = require("express");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");
const User = require("../models/User");
const Subscription = require("../models/Subscription");

const router = express.Router();

router.get("/subscriptions", auth, admin, async (req, res) => {
    try {
      const subscriptions = await Subscription.find()
        .populate("user", "name email role")
        .populate("plan", "name price duration");
  
      res.status(200).json(subscriptions);
    } catch (error) {
      console.error("Admin subscriptions error:", error);
      res.status(500).json({ message: "Failed to fetch subscriptions" });
    }
  });
  router.get("/users/status", auth, admin, async (req, res) => {
    const totalUsers = await User.countDocuments();
  
    const usersWithSubs = await Subscription.distinct("user", {
      status: "active",
    });
  
    res.json({
      total: totalUsers,
      withSubscription: usersWithSubs.length,
      withoutSubscription: totalUsers - usersWithSubs.length,
    });
  });
module.exports = router;
