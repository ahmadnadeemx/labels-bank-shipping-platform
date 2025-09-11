import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useUserContext } from "../../../context/UserContext";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaTimes,
  FaCheck,
  FaSpinner,
  FaVenus,
  FaMars,
  FaGenderless,
  FaBirthdayCake,
} from "react-icons/fa";
import { RiUserSettingsLine } from "react-icons/ri";

const UpdateUser = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { getUserById, UpdateUserProfile } = useUserContext();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    contactNo: "",
    gender: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const user = getUserById(userId);
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        age: user.age,
        contactNo: user.contactNo,
        gender: user.gender,
      });
    }
  }, [userId, getUserById]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validations
    if (!formData.name || formData.name.trim() === "") {
      toast.error("Name is required");
      return;
    }

    if (!formData.email || formData.email.trim() === "") {
      toast.error("Email is required");
      return;
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (!formData.age) {
      toast.error("Age is required");
      return;
    } else if (isNaN(formData.age) || formData.age < 1 || formData.age > 120) {
      toast.error("Age must be between 1 and 120");
      return;
    }

    if (!formData.contactNo || formData.contactNo.trim() === "") {
      toast.error("Phone number is required");
      return;
    } else if (!/^[\d\s\+\-\(\)]{6,20}$/.test(formData.contactNo)) {
      toast.error("Please enter a valid phone number");
      return;
    }

    if (!formData.gender) {
      toast.error("Please select a gender");
      return;
    }

    setIsSubmitting(true);

    try {
      await UpdateUserProfile(userId, {
        name: formData.name.trim(),
        email: formData.email.trim(),
        age: Number(formData.age),
        contactNo: formData.contactNo.trim(),
        gender: formData.gender,
      });

      setSuccess(true);

      navigate(-1);
    } catch (error) {
      console.error("Update failed:", error);
      toast.error(error.response?.data?.message || "Failed to update user");
    } finally {
      setIsSubmitting(false);
    }
  };
  const closeModal = () => {
    navigate(-1);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 flex items-center justify-center bg-black/50 dark:bg-gray-950/70 z-50 backdrop-blur-sm p-3 sm:p-6 overflow-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={closeModal}
      >
        <motion.div
          className="relative w-full max-w-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-cyan-500/20 shadow-2xl rounded-2xl px-5 py-8 sm:px-8 sm:py-10 overflow-y-auto max-h-[92vh]"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 120 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-200"
          >
            <FaTimes className="w-5 h-5" />
          </button>

          {/* Header */}
          <motion.h2
            className="text-center text-xl sm:text-2xl md:text-3xl font-bold text-cyan-700 dark:text-cyan-400 mb-1"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.3 }}
          >
            Update User
          </motion.h2>
          <motion.p
            className="text-center text-gray-500 dark:text-gray-400 mb-6 text-sm sm:text-base"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.3 }}
          >
            Edit user details below
          </motion.p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Name */}
            <div className="relative">
              <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-cyan-400/70" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 placeholder-gray-500 dark:placeholder-cyan-400/70 focus:ring-2 focus:ring-cyan-600 border border-gray-300 dark:border-gray-700 transition-all duration-300"
                required
              />
            </div>

            {/* Email */}
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-cyan-400/70" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 placeholder-gray-500 dark:placeholder-cyan-400/70 focus:ring-2 focus:ring-cyan-600 border border-gray-300 dark:border-gray-700 transition-all duration-300"
                required
              />
            </div>

            {/* Age & Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <FaBirthdayCake className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-cyan-400/70" />
                <input
                  type="number"
                  name="age"
                  placeholder="Age"
                  min="1"
                  max="120"
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-cyan-600 border border-gray-300 dark:border-gray-700 transition-all duration-300"
                  required
                />
              </div>

              <div className="relative">
                <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-cyan-400/70" />
                <input
                  type="tel"
                  name="contactNo"
                  placeholder="Phone Number"
                  value={formData.contactNo}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-cyan-600 border border-gray-300 dark:border-gray-700 transition-all duration-300"
                  required
                />
              </div>
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Gender
              </label>
              <div className="flex gap-2">
                {[
                  {
                    value: "Male",
                    label: "Male",
                    icon: <FaMars />,
                    color: "from-blue-500 to-cyan-500",
                  },
                  {
                    value: "Female",
                    label: "Female",
                    icon: <FaVenus />,
                    color: "from-pink-500 to-purple-500",
                  },
                  {
                    value: "Other",
                    label: "Other",
                    icon: <FaGenderless />,
                    color: "from-gray-500 to-gray-700",
                  },
                ].map((option) => (
                  <label key={option.value} className="flex-1 cursor-pointer">
                    <input
                      type="radio"
                      name="gender"
                      value={option.value}
                      checked={formData.gender === option.value}
                      onChange={handleChange}
                      className="hidden"
                      required
                    />
                    <div
                      className={`p-3 rounded-lg flex items-center justify-center text-sm transition-all duration-300 ${
                        formData.gender === option.value
                          ? `bg-gradient-to-r ${option.color} text-white shadow-md`
                          : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                      }`}
                    >
                      {option.icon}
                      <span className="ml-1">{option.label}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6">
              <button
                type="button"
                onClick={closeModal}
                className="flex items-center justify-center gap-2 neutral_btn"
              >
                <FaTimes /> Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting || success}
                className=" flex items-center justify-center gap-2 relative blue_btn"
              >
                {isSubmitting ? (
                  <>
                    <FaSpinner className="animate-spin" /> Updating...
                  </>
                ) : success ? (
                  <>
                    <FaCheck /> Success!
                  </>
                ) : (
                  <>
                    <RiUserSettingsLine /> Update User
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default UpdateUser;
