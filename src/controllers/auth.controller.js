const {User} = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const registerUser = async (req, res, next) => {
  try {
    const { body } = req;
    const user = await User.create(body);
    if (user) {
      res.status(201).json({ user, message: "User created succesfuly" });
    }
    res.status(400).json({ message: "Something went wrong" });
  } catch (err) {
    next(err);
  }
};

const loginUser = async (req, res, next) => {
    
  try {
    const { email, password } = req.body;
    let token
    
    const user = await User.findOne({ email });
    if (!user)
      return res.status(401).json({
        status: "failed",
        message:
          "Invalid email or password. Please try again with the correct credentials.",
      });

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid)
      return res.status(401).json({
        status: "failed",
        message:
          "Invalid email or password. Please try again with the correct credentials.",
      });
     token = jwt.sign({
      id: user._id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    {expiresIn: process.env.EXPIRY}
);

    res.status(200).json({
      status: "success",
      data: user,
      token,
      message: "You have successfully logged in.",
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { registerUser, loginUser };
