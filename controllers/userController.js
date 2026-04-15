const { users } = require("../models/userModel");

exports.getUsers = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Users fetch successfully...",
    data: users,
  });
};

exports.createUser = (req, res) => {
  users.push(req.body);
  res.status(201).json({
    success: true,
    message: "User created sucessfully...",
    data: req.body,
  });
};
