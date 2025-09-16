const express = require("express");
const {
  loginWithToken,
  loginUser,
  signupUser,
  verifyUserOTP,
  resendUserOTP,
  loginAdmin,
  handleGetAllUsers,
  handleDeleteUser,
  updateUser,
} = require("../controllers/userController/userController");
const { admin } = require("../middlewares/authMiddleware");

const router = express.Router();

// User Signup and Verification
router.get("/login-by-token", loginWithToken);
router.post("/login", loginUser); // for employees
router.post("/signup", signupUser); // User signup
router.post("/verify-user-otp", verifyUserOTP); // Verify user OTP
router.post("/resend-user-otp", resendUserOTP); // Resend user OTP
router.get("/", admin, handleGetAllUsers);
router.delete("/:id", admin, handleDeleteUser);
router.put("/:id", admin, updateUser);

module.exports = router;












// const express = require("express");
// const {
//   loginWithToken,
//   loginUser,
//   signupUser,
//   verifyUserOTP,
//   verifyAdminOTP,
//   resendUserOTP,
//   resendAdminOTP,
//   getAllUsers,
//   deleteUser,
//   loginAdmin,
//   addTime,
//   updateTime,
//   updateEmployeeBasicSalary,
//   changePassword,
//   updateAllowedLeaves,
//   updateEmployeeData,
// } = require("../controllers/userController/userController");
// const { protect, admin } = require("../middleware/authMiddleware");

// const router = express.Router();

// // User Signup and Verification
// router.get("/login-by-token", loginWithToken);
// router.post("/login", loginUser); // for employees
// router.post("/login-admin", loginAdmin); // for admin
// router.post("/signup", signupUser); // User signup
// router.post("/verify-user-otp", verifyUserOTP); // Verify user OTP
// router.post("/resend-user-otp", resendUserOTP); // Resend user OTP
// // Admin Verification
// router.post("/verify-admin-otp", verifyAdminOTP); // Verify admin OTP
// router.post("/resend-admin-otp", resendAdminOTP); // Resend user OTP

// // admin pannel apis
// router.get("/get-all-employees", admin, getAllUsers);
// router.delete("/users/:id", admin, deleteUser);

// // employee office timings
// router.post("/employee/add-time/:id", admin, addTime);
// router.put("/employee/update-time/:id", admin, updateTime);

// //basic salary
// router.put("/basic-salary/:id", admin, updateEmployeeBasicSalary);

// router.post("/change-password", changePassword);

// router.put("/update-leaves/:userId", admin, updateAllowedLeaves);

// router.put("/update-employee-data/:id", admin, updateEmployeeData);

// module.exports = router;
