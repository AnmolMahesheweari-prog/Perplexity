const userModel = require("../model/user.model");
const bcrypt = require("bcryptjs");
const sendEmail = require("../services/mail.service");
const JWT = require("jsonwebtoken");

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

    const emailToken = JWT.sign(
      {
        email: user.email,
      },
      process.env.JWT_KEY,
    );

    try {
      await sendEmail({
        to: email,
        subject: "Welcome to Perplexity",
        html: `<p>Hi ${username},</p>
         <p>Please click on link and</p>
         <a href="http://localhost:3000/api/auth/email-verify?token=${emailToken}">Verify your Email</a>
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

const emailVerify = async (req, res) => {
  const { token } = req.query;
  const decode = JWT.verify(token, process.env.JWT_KEY);

  const user = await userModel.findOne({ email: decode.email });

  if (!user) {
    return res.status(404).json({
      msg: " user Not found. inValid token",
    });
  }
  user.isVerified = true;
  await user.save();

  const html = `
    <h1> Email Verifyed !</h1>
    <p> you can login to your account</p>
   `;
  res.send(html);
};

const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email }).select("+password");

  if (!user) {
    return res.status(404).json({
      msg: " user not found",
      success: false,
    });
  }

  const hash = await bcrypt.hash(password, 10);
  const isValidPass = bcrypt.compare(hash, user.password);

  if (!isValidPass) {
    return res.status(409).json({
      msg: "inValid Password",
      success: false,
    });
  }

  if (!user.isVerified) {
    return res.status(409).json({
      msg: " email is not Verified",
      success: false,
    });
  }

  const token = JWT.sign(
    {
      Id: user._id,
    },
    process.env.JWT_KEY,
    {
      expiresIn: "7d",
    },
  );

  res.cookie("token", token);
  res.status(201).json({
    msg: "login successfully",
    success: true,
    user: {
      id: user._id,
      name: user.username,
      email: user.email,
    },
  });
};

const getMe = async (req, res) => {
  const userId = req.user.id;

  const user = await userModel.findOne(userId);

  if (!user) {
    return res.status(404).json({
      msg: "user not found",
      success: false,
    });
  }

  res.status(200).json({
    msg: "user fetched successfully",
    success: true,
    user,
  });
};

module.exports = { register, emailVerify, login, getMe };
