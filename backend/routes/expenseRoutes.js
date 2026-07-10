const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
} = require("../controllers/expenseController");

router.use(protect); // every route below requires a logged-in user

router.route("/").get(getExpenses).post(addExpense);
router.route("/:id").put(updateExpense).delete(deleteExpense);

module.exports = router;