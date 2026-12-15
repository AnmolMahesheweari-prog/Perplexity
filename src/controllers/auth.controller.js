const userModel = require("../model/user.model");
const bcrypt = require("bcryptjs");

const register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await userModel.create({
      username,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "An account with that username or email already exists",
      });
    }

    return next(error);
  }
};

module.exports = { register };
