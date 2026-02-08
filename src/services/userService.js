const { User } = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const createUser = async (userData) => {
  try {
    const newUser = await User.create(userData);
    return newUser;
  } catch (err) {
    if (err.code === 11000) {
      throw new Error("User with email already exists");
    }
    throw err;
  }
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("Email id not present");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Password does not match");
  }

  try {
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.EXPIRY }
    );

    return {
      token,
      message: "Login succesfull",
    };
  } catch (err) {
    throw err;
  }
};

const updateUserProfile = async (userId, data) => {
  const updateData = {};

  if (data.name) {
    updateData.name = data.name;
  }

  if (data.address) {
    updateData.address = {
      city: data.address.city,
      state: data.address.state,
      zipCode: data.address.zipCode,
    };
  }

  const updatedUser = await User.findByIdAndUpdate(
    userId,
    { $set: updateData },
    {
      new: true,
      runValidators: true,
      select: "-password",
    }
  );

  return updatedUser;
};

module.exports = { createUser, loginUser, updateUserProfile };
