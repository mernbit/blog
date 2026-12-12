const User = require("../models/user.model.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const login = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email) return console.log("Email not found");
    if (!password) return console.log("Password not found");

    email = email.trim();
    password = password.trim();

    const user = await User.findOne({ email });
    if (!user) return console.log("User not found, consider registering");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ msg: "Invalid Credentials" });
    const payload = { email: user.email, role: user.role };

    const token = await jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.status(200).json({ msg: "Sign in success", token });
  } catch (error) {
    res.status(500).json({ msg: "Unable to login. INTERNAL ERR" });
    console.log(error);
  }
};

module.exports = login;
