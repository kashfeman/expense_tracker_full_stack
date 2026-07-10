const Expense = require("../models/Expense");

// @desc  Get all expenses for logged-in user
// @route GET /api/expenses
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user._id }).sort({
      createdAt: 1,
    });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Add a new expense
// @route POST /api/expenses
const addExpense = async (req, res) => {
  try {
    const { amount, date, category, note } = req.body;

    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({ message: "Please enter a valid positive amount" });
    }
    if (!date) {
      return res.status(400).json({ message: "Please select a date" });
    }
    if (!category) {
      return res.status(400).json({ message: "Please select a category" });
    }

    const expense = await Expense.create({
      user: req.user._id,
      amount: Number(amount),
      date,
      category,
      note: note || "",
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Update an expense
// @route PUT /api/expenses/:id
const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    if (expense.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const { amount, date, category, note } = req.body;

    expense.amount = amount !== undefined ? Number(amount) : expense.amount;
    expense.date = date || expense.date;
    expense.category = category || expense.category;
    expense.note = note !== undefined ? note : expense.note;

    const updatedExpense = await expense.save();
    res.json(updatedExpense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Delete an expense
// @route DELETE /api/expenses/:id
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    if (expense.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await expense.deleteOne();
    res.json({ message: "Expense removed", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getExpenses, addExpense, updateExpense, deleteExpense };