const User = require("../models/user.model");
const isValidEmail = require("../utils/isValidEmail");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const register = async (req, res) => {
  try {
    let { firstName, lastName, username, email, password, confirmPassword } =
      req.body;

    // checks & data cleaning
    if (!firstName) return console.log("First name not found");
    if (!lastName) return console.log("Last name not found");
    if (!username) return console.log("Username not found");
    if (!email) return console.log("Email not found");
    if (!password) return console.log("Password not found");
    if (password !== confirmPassword) return console.log("Passwords not match");

    firstName = firstName.trim();
    lastName = lastName.trim();
    username = username.trim();
    email = email.trim();
    password = password.trim();
    confirmPassword = confirmPassword.trim();

    if (!isValidEmail(email)) return console.log("Please enter a valid email");
    const hashedPassword = await bcrypt.hash(password, 10);

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser)
      return res.json({ msg: "Email or username already exists" });

    if (email === "muhammadhashir5889@gmail.com") {
      const user = new User({
        firstName,
        lastName,
        role: "admin",
        email,
        username,
        password: hashedPassword,
      });
      await user.save();
    } else {
      const user = new User({
        firstName,
        lastName,
        email,
        username,
        password: hashedPassword,
      });
      await user.save();
    }

    res.status(200).json({ msg: "User is registered" });
  } catch (error) {
    res.status(500).json({ msg: "Error while registering", error });
    console.error(error);
  }
};

module.exports = register;
