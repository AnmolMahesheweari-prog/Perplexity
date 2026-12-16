const userModel = require("../model/user.model");
const bcrypt = require("bcryptjs");

const register = async (req, res, next) => {
  const { username, email, password } = req.body;

  const alReady = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (alReady) {
    return res.status(401).json({
      msg: "user Already exist",
    });
  }

  const user = await userModel.create({
    username,
    email,
    password,
  });
};

module.exports = { register };
