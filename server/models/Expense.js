const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    amount: {
      type: Number,
      required: true
    },

    category: {
      type: String,
      default: "Other"
    },

    date: {
      type: Date,
      default: Date.now
    },

    userId: {
      type: String,
      required: true
    },

    isDeleted: {
      type: Boolean,
      default: false
    }

  },


  {
    timestamps: true
  });


module.exports = mongoose.model("Expense", expenseSchema);