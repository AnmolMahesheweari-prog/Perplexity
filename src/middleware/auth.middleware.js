const JWT = require("jsonwebtoken");

async function authUser(req, res, next) {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      msg: "unAuthorized user",
      success: false,
      error: "not token provided",
    });
  }

  try {
    const decode = JWT.verify(token, process.env.JWT_KEY);
    req.user = decode;

    next();
  } catch (error) {
    return res.status(401).json({
      msg: "unAuthoriezed",
      success: false,
      err: error,
    });
  }
}

module.exports = authUser;
