import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/router";
import toast from "react-hot-toast";

const OTPVerification = () => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);
  const { verifyOTP, resendOTP, handleSkipVerification } = useAuth();
  const router = useRouter();
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendTimeout, setResendTimeout] = useState(0);

  // Initialize focus on first input
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  // Handle resend timeout countdown
  useEffect(() => {
    let timer;
    if (resendTimeout > 0) {
      timer = setTimeout(() => {
        setResendTimeout(resendTimeout - 1);
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [resendTimeout]);

  const handleVerifyOTP = async () => {
    const otpCode = otp.join("");

    setIsVerifying(true);
    try {
      await verifyOTP(otpCode);
      toast.success("OTP verified successfully!");
      router.push("/dashboard");
    } catch (error) {
      // toast.error(error?.message || "Invalid OTP. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResendOTP = async () => {
    setIsResending(true);
    try {
      await resendOTP();
      setResendTimeout(30); // 30 seconds cooldown
    } catch (error) {
      toast.error(error.message || "Failed to resend OTP.");
    } finally {
      setIsResending(false);
    }
  };

  const handleInputChange = (index, value) => {
    if (/[^0-9]/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }

    // Handle Enter key submission when last input is filled
    if (e.key === "Enter" && index === 5 && otp[index]) {
      handleVerifyOTP();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").slice(0, 6);
    if (/^\d{6}$/.test(pasteData)) {
      const newOtp = pasteData.split("");
      setOtp(newOtp);
      inputRefs.current[5].focus();
      // Auto-submit when pasting a complete OTP
      setTimeout(() => handleVerifyOTP(), 100);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl w-full max-w-md border border-white/20">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Verify Your Email
          </h1>
          <p className="text-gray-600">
            We&apos;ve sent a 6-digit code to your email
          </p>

          <p className="text-sm text-gray-500 mt-1">
            Please check your inbox and enter it below
          </p>
        </div>

        {/* OTP Input Boxes */}
        <div className="flex justify-center space-x-3 mb-8">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleInputChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className="w-12 h-14 text-2xl text-center border border-gray-300 bg-white text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              aria-label={`OTP digit ${index + 1}`}
            />
          ))}
        </div>

        {/* Verify Button */}
        <button
          onClick={handleVerifyOTP}
          disabled={isVerifying}
          className="w-full bg-gradient-to-r from-black to-gray-900 
             hover:from-gray-900 hover:to-black 
             text-white py-3.5 rounded-xl font-semibold 
             shadow-md hover:shadow-lg hover:shadow-black/40
             transition-all duration-300 disabled:opacity-70 
             disabled:cursor-not-allowed mb-3 cursor-pointer"
        >
          {isVerifying ? (
            <span className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 
             0 5.373 0 12h4zm2 5.291A7.962 
             7.962 0 014 12H0c0 3.042 1.135 
             5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Verifying...
            </span>
          ) : (
            "Verify Code"
          )}
        </button>

        {/* Skip Verification Button */}
        <button
          onClick={handleSkipVerification}
          className="neutral_btn  w-full"
        >
          Skip Verification
        </button>

        {/* Resend OTP */}
        <div className="text-center mt-4">
          <p className="text-sm text-gray-500">
            Didn&apos;t receive the code?{" "}
            <button
              onClick={handleResendOTP}
              disabled={isResending || resendTimeout > 0}
              className="text-blue-600 hover:text-blue-800 font-medium disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none cursor-pointer"
            >
              {isResending ? "Sending..." : "Resend OTP"}
            </button>
          </p>
          {resendTimeout > 0 && (
            <p className="text-xs text-gray-400 mt-1">
              Resend available in {resendTimeout} seconds
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;
