const User = require("../../models/User");
const bcrypt = require("bcrypt");
const { generateToken } = require("../../utils/jwtUtils");
const { generateOTP } = require("../../utils/randomUtils");
const sendOtpEmailToUser = require("./sendOTPEmail");
const {
  sendSuccessResponse,
  sendErrorResponse,
} = require("../../utils/responseUtils");

// Utility function to clean user object
const cleanUserObject = (user) => {
  if (!user) return null;

  let userObject = user.toObject();
  delete userObject.password;
  delete userObject.otp;

  return userObject;
};

const loginWithToken = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return sendErrorResponse(res, "User not logged in.", 400, null, false);
    }

    const dbUser = await User.findOne({ email: user.email });

    if (dbUser) {
      dbUser.lastVisit = new Date();
      await dbUser.save();

      const sanitizedUser = cleanUserObject(dbUser);
      const authToken = await generateToken(sanitizedUser);

      return sendSuccessResponse(
        res,
        { userData: sanitizedUser, authToken },
        "User logged in successfully.",
        200,
        false
      );
    }

    sendErrorResponse(res, "User not found.", 404, null, false);
  } catch (error) {
    console.error("Error verifying token:", error);
    sendErrorResponse(res, "Invalid or expired token.", 401, error, false);
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendErrorResponse(res, "Email and password are required.", 400);
    }

    const user = await User.findOne({ email });

    if (!user) {
      return sendErrorResponse(res, "User not found.", 404);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return sendErrorResponse(res, "Invalid password.", 400);
    }

    if (user?.isAdmin) {
      return sendErrorResponse(res, "Only employees can log in.", 400);
    }
    if (!user.isVerified) {
      // Generate new OTP
      const otpCode = generateOTP(6);
      user.otp = { optCode: otpCode, expiresAt: Date.now() + 600000 }; // 10 minutes
      await user.save();

      try {
        await sendOtpEmailToUser(user.email, otpCode);
      } catch (emailError) {
        console.error("Error sending OTP email:", emailError);
        return sendErrorResponse(
          res,
          "Failed to send OTP. Please try again.",
          500,
          emailError  
        );
      }
    }

    user.lastLogin = new Date();
    await user.save();

    const sanitizedUser = cleanUserObject(user);
    const authToken = await generateToken(sanitizedUser);

    sendSuccessResponse(
      res,
      { authToken, userData: sanitizedUser },
      "Login Successful"
    );
  } catch (error) {
    console.error("Error in loginUser:", error);
    sendErrorResponse(res, error.message, 500, error);
  }
};

const signupUser = async (req, res) => {
  try {
    const { name, email, password, contactNo, gender } = req.body;

    console.log(name, email, password, contactNo, gender);

    if (!name || !email || !password || !contactNo || !gender) {
      return sendErrorResponse(res, "All fields are required.", 400);
    }

    // Validate email format
    const emailRegex = /^[^\s+@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return sendErrorResponse(res, "Invalid email format.", 400);
    }

    // Check if the email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return sendErrorResponse(res, "Email already exists.", 409);
    }

    // Generate OTP and set expiration
    const otpCode = generateOTP(6);

    // Create a new user with all fields
    const newUser = new User({
      name,
      email,
      password,
     
      contactNo,
      gender,
      otp: { optCode: otpCode, expiresAt: Date.now() + 600000 },
      isVerified: false,
    });
    // Save the new user to the database
    await newUser.save();

    // Send OTP to the user's email
    try {
      await sendOtpEmailToUser(email, otpCode);
    } catch (emailError) {
      console.error("Error sending OTP email:", emailError);
      return sendErrorResponse(
        res,
        "Failed to send OTP. Please try again.",
        500,
        emailError
      );
    }

    // Generate authentication token
    const sanitizedUser = cleanUserObject(newUser);
    const authToken = await generateToken(sanitizedUser);

    // Send success response
    sendSuccessResponse(
      res,
      { authToken, userData: sanitizedUser },
      "OTP sent to your email.",
      201
    );
  } catch (error) {
    console.error("Error in signupUser:", error);
    sendErrorResponse(res, "Internal server error.", 500, error);
  }
};

const verifyUserOTP = async (req, res) => {
  try {
    const userData = req.user;

    // Check if user data exists in the request
    if (!userData) {
      return sendErrorResponse(res, "Unauthorized access.", 401);
    }

    // Fetch the user document from the database
    const user = await User.findOne({ email: userData.email });

    if (!user) {
      return sendErrorResponse(res, "User not found.", 404);
    }

    const { otp } = req.body;

    // Validate if OTP is provided
    if (!otp) {
      return sendErrorResponse(res, "OTP is required.", 400);
    }

    // Check if OTP matches and is not expired
    if (!user.otp || user.otp.optCode !== otp) {
      return sendErrorResponse(res, "Invalid OTP.", 400);
    }

    if (Date.now() > user.otp.expiresAt) {
      return sendErrorResponse(res, "OTP has expired.", 400);
    }

    // Mark the user as verified and clear OTP
    user.isVerified = true;
    user.otp = null;
    user.lastLogin = new Date(); // add login date
    await user.save();

    // Use the cleanUserObject function
    const sanitizedUser = cleanUserObject(user);

    // Generate token for the user
    const authToken = await generateToken(sanitizedUser);

    sendSuccessResponse(
      res,
      { authToken, userData: sanitizedUser },
      "User verified successfully."
    );
  } catch (error) {
    console.error("Error in verifyUserOTP:", error);
    sendErrorResponse(res, "Internal server error.", 500, error);
  }
};

const resendUserOTP = async (req, res) => {
  try {
    const user = await User.findOne({ email: req?.user?.email });

    if (!user) {
      return sendErrorResponse(res, "User not found.", 404);
    }

    const otpCode = generateOTP(6);
    user.otp = { optCode: otpCode, expiresAt: Date.now() + 600000 }; // OTP valid for 10 minutes
    await user.save();
    await sendOtpEmailToUser(user.email, otpCode);

    // Use cleanUserObject for sanitization
    const sanitizedUser = cleanUserObject(user);

    // Generate auth token
    const authToken = await generateToken(sanitizedUser);

    sendSuccessResponse(
      res,
      { authToken, userData: sanitizedUser },
      "OTP resent successfully.",
      200,
      true
    );
  } catch (error) {
    console.error("Error in resendUserOTP:", error);
    sendErrorResponse(res, "Internal server error.", 500, error);
  }
};

const handleGetAllUsers = async (req, res) => {
  try {
    let users = await User.find({});
    console.log("users : ", users);
    const sanitizedUsers = users.map((user) => cleanUserObject(user));
    sendSuccessResponse(res, { users: sanitizedUsers }, "", 200, false);
  } catch (error) {
    console.log(error);
    sendErrorResponse(res, "Error fetching users", 500, error);
  }
};

const handleDeleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if the ID is provided
    if (!id) {
      return sendErrorResponse(res, "User ID is required", 400);
    }

    // Find the user by ID and delete them
    const deletedUser = await User.findByIdAndDelete(id);

    // Check if the user was found and deleted
    if (!deletedUser) {
      return sendErrorResponse(res, "User not found", 404);
    }

    // Send a success response
    sendSuccessResponse(
      res,
      { user: deletedUser },
      "User deleted successfully",
      200,
      false
    );
  } catch (error) {
    console.log(error);
    sendErrorResponse(res, "Error deleting user", 500, error);
  }
};

// @desc    Update user profile
// @route   PUT /api/users/:id
// @access  Private/Admin

const updateUser = async (req, res) => {
  try {
    const { name, email, contactNo, gender } = req.body;
    const userId = req.params.id;

    // Basic validation
    if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
      return sendErrorResponse(res, "Invalid user ID format", 400);
    }

    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return sendErrorResponse(res, "User not found", 404);
    }

    // Validate email if provided
    if (email) {
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        return sendErrorResponse(res, "Please enter a valid email", 400);
      }

      // Check if email is already taken by another user
      const existingUser = await User.findOne({ email });
      if (existingUser && existingUser._id.toString() !== userId) {
        return sendErrorResponse(res, "Email already in use", 400);
      }
    }


    // Validate contact number if provided
    if (contactNo && !/^[\d\s\+\-\(\)]{6,20}$/.test(contactNo)) {
      return sendErrorResponse(res, "Please enter a valid phone number", 400);
    }

    // Validate gender if provided
    const allowedGenders = ["Male", "Female", "Other"];
    if (gender && !allowedGenders.includes(gender)) {
      return sendErrorResponse(
        res,
        "Gender must be Male, Female, or Other",
        400
      );
    }

    // Prepare update object with only the fields that are provided
    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (contactNo) updateData.contactNo = contactNo;
    if (gender) updateData.gender = gender;

    // Update user
    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
      runValidators: true,
    }).select("-password -otp -__v");

    sendSuccessResponse(
      res,
      { user: updatedUser },
      "User updated successfully",
      200,
      true
    );
  } catch (error) {
    console.error("Error updating user:", error);

    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      return sendErrorResponse(
        res,
        "Validation error",
        400,
        { errors: messages },
        true
      );
    }

    sendErrorResponse(res, "Server error", 500, error, true);
  }
};

module.exports = {
  loginWithToken,
  loginUser,
  // loginAdmin,
  signupUser,
  verifyUserOTP,
  resendUserOTP,
  handleGetAllUsers,
  handleDeleteUser,
  updateUser,
};
