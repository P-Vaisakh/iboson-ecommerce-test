const userService = require("../services/userService");

const createNewUser = async(req, res, next) => {
  console.log("hitttt");
  
  try {
    const user = await userService.createUser(req.body);
    
    res.status(201).json({ message: "User created succesfully", user });
  } catch (err) {
    next(err);
  }
};

const loginUser = async(req, res, next) => {
  try {
    const user = await userService.loginUser(req.body);
    
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
};

module.exports = {createNewUser, loginUser}
