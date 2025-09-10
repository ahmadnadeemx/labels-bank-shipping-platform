const Admin = require("../models/Admin.js");
const { generateToken } = require("../utils/jwtUtils.js");
const bcrypt = require("bcryptjs");
const {
  sendSuccessResponse,
  sendErrorResponse,
} = require("../utils/responseUtils.js");

// Login with email/password
const login = async (req, res) => {
  console.log("login req : ", req.body)
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ "userData.email": email });
    if (!admin) {
      return sendErrorResponse(res, "Admin not found", 404);
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return sendErrorResponse(res, "Invalid credentials", 400);
    }

    const authToken = generateToken({
      id: admin._id,
      email: admin.userData.email,
      isAdmin: admin.isAdmin,
    });

    return sendSuccessResponse(
      res,
      {
        authToken,
        admin: {
          id: admin._id,
          userData: {
            name: admin.userData.name,
            email: admin.userData.email,
          },
          isAdmin: admin.isAdmin,
        },
      },
      "Login successful"
    );
  } catch (error) {
    return sendErrorResponse(res, "Login failed", 500, error);
  }
};

// Login with token (verify token)
const loginWithToken = async (req, res) => {
  try {
    const admin = await Admin.findById(req.user.id).select("-password");
    if (!admin) {
      return sendErrorResponse(res, "Admin not found", 404);
    }

    return sendSuccessResponse(
      res,
      {
        id: admin._id,
        userData: {
          name: admin.userData.name,
          email: admin.userData.email,
        },
        isAdmin: admin.isAdmin,
      },
      "Token verified successfully",
      200,
      false
    );
  } catch (error) {
    return sendErrorResponse(res, "Token verification failed", 500, error);
  }
};

// Signup new admin
const signup = async (req, res) => {
  try {
    const { name, email, isAdmin, password } = req.body;
    const existingAdmin = await Admin.findOne({ "userData.email": email });
    if (existingAdmin) {
      return sendErrorResponse(res, "Admin already exists", 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = new Admin({
      userData: {
        name,
        email,
      },
      password: hashedPassword,
      isAdmin: isAdmin || false,
    });

    await newAdmin.save();

    const authToken = generateToken({
      id: newAdmin._id,
      email: newAdmin.userData.email,
      isAdmin: newAdmin.isAdmin,
    });

    return sendSuccessResponse(
      res,
      {
        authToken,
        admin: {
          id: newAdmin._id,
          userData: {
            name: newAdmin.userData.name,
            email: newAdmin.userData.email,
          },
          isAdmin: newAdmin.isAdmin,
        },
      },
      "Signup successful",
      201
    );
  } catch (error) {
    return sendErrorResponse(res, "Signup failed", 500, error);
  }
};

module.exports = { login, loginWithToken, signup };
