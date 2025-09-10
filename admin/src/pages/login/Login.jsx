import { useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
} from "react-icons/fa";

const Login = () => {
  const [email, setEmail] = useState("admin@gmail.com");
  const [password, setPassword] = useState("admin12345");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState({
    email: false,
    password: false,
  });
  const { login, isLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
        const result =  await login(email, password);
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-4 overflow-hidden">
      <motion.div
        initial={{ y: -50, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{
          duration: 0.6,
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
        className="relative w-full max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-cyan-500/30 shadow-2xl rounded-2xl px-8 pt-16 pb-8"
        style={{
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
        }}
      >
        {/* Animated Header */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-center">
          <motion.h2
            className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.3 }}
          >
            Welcome Back
          </motion.h2>
          <motion.div
            className="h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mt-2 mx-auto"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
            style={{ originX: 0, width: "80px" }}
          />
        </div>

        <form onSubmit={handleSubmit} className="relative space-y-6 mt-3">
          {/* Email Field */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4, type: "spring" }}
            className="relative"
          >
            <motion.div
              className="absolute left-3 top-1/2 transform -translate-y-1/2"
              animate={{
                color: isFocused.email ? "#0891b2" : "#6b7280",
              }}
              transition={{ duration: 0.2 }}
            >
              <FaEnvelope className="dark:text-cyan-400/70" />
            </motion.div>
            <input
              type="email"
              placeholder="Email"
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 placeholder-gray-500 dark:placeholder-cyan-400/70 focus:outline-none focus:ring-2 focus:ring-cyan-600 border border-gray-300 dark:border-gray-700 hover:ring-2 hover:ring-cyan-500 transition-all duration-300 shadow-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setIsFocused({ ...isFocused, email: true })}
              onBlur={() => setIsFocused({ ...isFocused, email: false })}
              required
            />
          </motion.div>

          {/* Password Field */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4, type: "spring" }}
            className="relative"
          >
            <motion.div
              className="absolute left-3 top-1/2 transform -translate-y-1/2"
              animate={{
                color: isFocused.password ? "#0891b2" : "#6b7280",
              }}
              transition={{ duration: 0.2 }}
            >
              <FaLock className="dark:text-cyan-400/70" />
            </motion.div>
            <input
              type={isPasswordVisible ? "text" : "password"}
              placeholder="Password"
              className="w-full pl-10 pr-10 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 placeholder-gray-500 dark:placeholder-cyan-400/70 focus:outline-none focus:ring-2 focus:ring-cyan-600 border border-gray-300 dark:border-gray-700 hover:ring-2 hover:ring-cyan-500 transition-all duration-300 shadow-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setIsFocused({ ...isFocused, password: true })}
              onBlur={() => setIsFocused({ ...isFocused, password: false })}
              required
            />
            <motion.button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              tabIndex={-1}
            >
              {isPasswordVisible ? (
                <FaEyeSlash className="text-gray-500 dark:text-cyan-400/70 hover:text-cyan-600 dark:hover:text-cyan-300" />
              ) : (
                <FaEye className="text-gray-500 dark:text-cyan-400/70 hover:text-cyan-600 dark:hover:text-cyan-300" />
              )}
            </motion.button>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.3 }}
          >
            <motion.button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 shadow-lg transition-all duration-300 relative overflow-hidden ${
                isLoading ? "opacity-90 cursor-not-allowed" : ""
              }`}
              whileHover={
                !isLoading
                  ? {
                      scale: 1.02,
                      boxShadow: "0 5px 15px -3px rgba(8, 145, 178, 0.4)",
                    }
                  : {}
              }
              whileTap={!isLoading ? { scale: 0.98 } : {}}
            >
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <motion.span
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center justify-center"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                    Authenticating...
                  </motion.span>
                ) : (
                  <motion.span
                    key="submit"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center justify-center"
                  >
                    Continue <FaArrowRight className="ml-2" />
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Shine animation when not loading */}
              {!isLoading && (
                <motion.div
                  className="absolute inset-0 bg-white/10"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.8,
                  }}
                />
              )}
            </motion.button>
          </motion.div>

          {/* <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center pt-2"
          >
            <a 
              href="#" 
              className="text-sm text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors duration-200 inline-flex items-center"
            >
              Forgot password?
            </a>
          </motion.div> */}
        </form>
      </motion.div>
    </div>
  );
};

export default Login;
