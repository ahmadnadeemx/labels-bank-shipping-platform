require("dotenv").config();
const { decodeToken } = require("../utils/jwtUtils");

// This middleware will decode the token and add the user to req.user
exports.parseToken = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = await decodeToken(token);

      if (decoded) {
        req.user = decoded; // Setting the user from decoded token
      }
    } catch (error) {
      req.user = undefined;
    }
  }

  next(); // Continue to next middleware
};

// This middleware will check if the user exists (i.e., req.user is set)
exports.protect = async (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authorized." });
  }
  next(); // Proceed to the next middleware
};

// This middleware will check if the user is an admin
exports.admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    return next();
  } else {
    res.status(403).json({ message: "Not authorized as admin" });
  }
};

exports.user = (req, res, next) => {
  if (req.user && !req.user.isAdmin) {
    return next();
  } else {
    res.status(403).json({ message: "Not authorized as user" });
  }
};
