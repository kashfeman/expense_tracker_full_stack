const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const { getBudgets, saveBudget } = require("../controllers/budgetController");

router.use(protect);

router.route("/").get(getBudgets).post(saveBudget);

module.exports = router;