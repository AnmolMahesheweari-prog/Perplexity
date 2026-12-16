const userModel = require("../model/user.model");
const bcrypt = require("bcryptjs");
const sendEmail = require("../services/mail.service");

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const alReady = await userModel.findOne({
      $or: [{ username }, { email }],
    });

    if (alReady) {
      return res.status(409).json({
        msg: "User already exists",
      });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      username,
      email,
      password: hash,
    });

    let emailSent = false;

    try {
      await sendEmail({
        to: email,
        subject: "Welcome to Perplexity",
        html: `<p>Hi ${username},</p>
        <p>Thank you for registering at Perplexity!</p>`,
      });

      emailSent = true;
    } catch (emailError) {
      console.error("EMAIL ERROR:", emailError);
    }

    return res.status(201).json({
      msg: "User registered successfully",
      success: true,
      emailSent,
      user: {
        id: user._id,
        name: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("REGISTER ERROR:", error);

    return res.status(500).json({
      success: false,
      msg: "Registration failed",
    });
  }
};

module.exports = { register };
