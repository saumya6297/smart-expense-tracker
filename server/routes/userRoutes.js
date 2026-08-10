const express = require("express");
const router = express.Router();
const User = require("../models/User");


// SIGNUP

router.post("/signup", async (req, res) => {

  try {

    const user = new User(req.body);

    await user.save();

    res.json({
      message: "User registered successfully",
      user
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Signup failed"
    });

  }

});




// LOGIN

router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({
      email,
      password
    });

    if (!user) {

      return res.status(400).json({
        message: "Invalid credentials"
      });

    }

    res.json({
      message: "Login successful",
      user
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Login failed"
    });

  }

});




// UPDATE USER INCOME

router.put("/income/:id", async (req, res) => {

  try {

    const updatedUser = await User.findByIdAndUpdate(

      req.params.id,

      {
        income: req.body.income
      },

      {
        new: true
      }

    );

    res.json(updatedUser);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Income update failed"
    });

  }

});
router.put("/change-password/:id", async (req, res) => {

  try {

    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (user.password !== oldPassword) {
      return res.status(400).json({
        message: "Old Password Incorrect"
      });
    }

    user.password = newPassword;

    await user.save();

    res.json({
      message: "Password Changed Successfully"
    });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });

  }

});

module.exports = router;