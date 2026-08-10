const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");

// ➕ ADD EXPENSE
router.post("/", async (req, res) => {
    try {
        const expense = new Expense(req.body);
        await expense.save();

        res.json({
            message: "Expense added",
            expense,
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Failed to add expense",
        });
    }
});

// 📥 GET USER EXPENSES
router.get("/:userId", async (req, res) => {
    try {
        const expenses = await Expense.find({
            userId: req.params.userId,
            isDeleted: false
        });

        res.json(expenses);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});
// ✏ UPDATE EXPENSE
router.put("/:id", async (req, res) => {
    try {

        const updatedExpense = await Expense.findByIdAndUpdate(
            req.params.id,
            {
                title: req.body.title,
                amount: req.body.amount,
                category: req.body.category,
                date: req.body.date
            },
            {
                new: true
            }
        );

        if (!updatedExpense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.json({
            message: "Expense Updated Successfully",
            expense: updatedExpense
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
});
//delete

router.delete("/:id", async (req, res) => {
    try {

        await Expense.findByIdAndUpdate(
            req.params.id,
            {
                isDeleted: true
            }
        );

        res.json({
            message: "Expense Deleted"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
});
module.exports = router;