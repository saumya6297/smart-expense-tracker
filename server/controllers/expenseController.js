const Expense = require("../models/Expense");

// ➤ Add Expense
exports.addExpense = async (req, res) => {
  try {
    const data = new Expense(req.body);
    await data.save();
    res.json({ message: "Expense Added", data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➤ Get All Expenses (user wise)
exports.getExpenses = async (req, res) => {
  try {
    const data = await Expense.find({ userId: req.params.userId });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➤ Get Expense by ID
exports.getExpenseById = async (req, res) => {
  try {
    const data = await Expense.findById(req.params.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➤ Update Expense
exports.updateExpense = async (req, res) => {
  try {
    const data = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ message: "Expense Updated", data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➤ Delete Expense
exports.deleteExpense = async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: "Expense Deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};