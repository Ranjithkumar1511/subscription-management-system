const express = require("express");
const auth = require("../middleware/auth");
const Plan = require("../models/Plan");
const Subscription = require("../models/Subscription");

const router = express.Router();

router.post("/subscribe/:planId", auth, async (req, res) => {
  try {
    const planId = Number(req.params.planId);
    console.log(planId,"planId");
    const plan = await Plan.findOne({ id: planId });
    console.log(plan,"plant");
    if (!plan) {
      return res.status(404).json({ message: "Plan not found" });
    }
    const existingSub = await Subscription.findOne({
      user: req.user.id,
      status: "active",
    });

    if (existingSub) {
      return res
        .status(400)
        .json({ message: "You already have an active subscription" });
    }
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + plan.duration);
    const subscription = await Subscription.create({
      user: req.user.id,
      plan: plan._id,
      startDate,
      endDate,
      status: "active",
    });
    res.status(201).json({
      message: "Subscription successful",
      subscription,
    });
  } catch (error) {
    console.error("Subscribe error:", error);
    res.status(500).json({ message: "Subscription failed" });
  }
});
router.get("/my-subscription", auth, async (req, res) => {
    const sub = await Subscription.findOne({
      user: req.user?.id,
      status: "active",
    }).populate("plan");
  
    if (!sub) {
      return res.status(404).json({ message: "No active subscription" });
    }
  
    res.json(sub);
  });
  
module.exports = router;
