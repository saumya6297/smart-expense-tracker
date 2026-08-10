const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  address: String,
  gender: String,
  password: String,

  income: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("User", userSchema);