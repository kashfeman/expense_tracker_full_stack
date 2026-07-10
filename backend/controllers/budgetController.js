const Budget = require("../models/Budget");

// @desc  Get all budgets for logged-in user
// @route GET /api/budgets
const getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({ user: req.user._id });
    res.json(budgets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Create or update a budget for a given month/year
// @route POST /api/budgets
const saveBudget = async (req, res) => {
  try {
    const { month, year, amount } = req.body;

    if (!month || !year || !amount || Number(amount) <= 0) {
      return res.status(400).json({ message: "Please enter a valid budget" });
    }

    // upsert: update if a budget for this month/year already exists, else create
    const budget = await Budget.findOneAndUpdate(
      { user: req.user._id, month, year },
      { amount: Number(amount) },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getBudgets, saveBudget };