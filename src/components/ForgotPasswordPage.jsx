"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, ArrowLeft } from "lucide-react";
import { monitorBackend } from "../../utils/constants";
const ForgotPasswordPage = ({ onBackToLogin, onResetSuccess }) => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  setError("");
  setSuccess("");

  try {
    if (!email) {
      throw new Error("Please enter your email address");
    }

    const response = await fetch(`${monitorBackend}/password/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    setSuccess("Password reset link has been sent to your email");
    onResetSuccess && onResetSuccess(); // Optional callback after success
  } catch (err) {
    setError(err.message);
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center bg-slate-900 p-4 overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIj48cGF0aCBkPSJNMCAwaDQwdjQwSDB6IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTIwIDIwTDAgNDBNMjAgMjBMNDAgME0yMCAyMEwwIDBNMjAgMjBMNDAgNDBNMjAgMjBMMCAyME0yMCAyMEw0MCAyMCIgc3Ryb2tlPSIjM2I0MjVjIiBzdHJva2Utd2lkdGg9IjAuNSIvPjwvc3ZnPg==')]">
          <motion.div
            className="absolute inset-0 bg-slate-900/30"
            animate={{ opacity: [0.3, 0.5, 0.3] }}
            transition={{
              duration: 8,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        </div>
      </div>

      {/* Main container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-md"
      >
        {/* Glass card */}
        <div className="relative overflow-hidden rounded-xl backdrop-blur-lg bg-slate-800/50 border border-slate-700/50 shadow-xl">
          {/* Animated top border */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />

          <div className="p-8">
            <div className="text-center mb-6">
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="mb-4"
              >
                <div className="relative inline-block">
                  <div className="absolute inset-0 rounded-full bg-gray-500 blur-xl opacity-20"></div>
                  <div className="relative flex items-center justify-center w-14 h-14 mx-auto rounded-xl bg-gray-700/80 border border-gray-600/50">
                    <img
                      src="https://bytemasks-bucket-repo.s3.us-east-1.amazonaws.com/BSH/assets/logo-nobg.png"
                      alt="Company Logo"
                      width={32}  // matches your h-6 (6 * 4 = 24px)
                      height={32} // matches your w-6 (6 * 4 = 24px)
                      className="object-contain"
                    />
                  </div>
                </div>
              </motion.div>

              <motion.h1
                initial={{ y: 5, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-2xl font-bold text-white mb-1"
              >
                Forgot Password
              </motion.h1>

              <motion.p
                initial={{ y: 5, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-slate-400 text-sm"
              >
                Enter your email to reset your password
              </motion.p>
            </div>

            <form onSubmit={handleSubmit}>
              <motion.div
                initial={{ y: 5, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mb-4"
              >
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-slate-500" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-800/70 border border-slate-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </motion.div>

              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mb-4 overflow-hidden"
                  >
                    <div className="p-3 bg-red-900/30 text-red-300 rounded-lg text-sm border border-red-800/50 flex items-start">
                      <svg
                        className="h-4 w-4 mt-0.5 mr-2 flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>{error}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mb-4 overflow-hidden"
                  >
                    <div className="p-3 bg-green-900/30 text-green-300 rounded-lg text-sm border border-green-800/50 flex items-start">
                      <svg
                        className="h-4 w-4 mt-0.5 mr-2 flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>{success}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                initial={{ y: 5, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mb-4"
              >
                <button
                  type="submit"
                  disabled={isLoading || success}
                  className={`w-full py-2.5 px-4 rounded-lg font-medium text-sm tracking-wide transition-all ${
                    isLoading || success
                      ? "bg-blue-700/50 cursor-not-allowed"
                      : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500"
                  } text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 relative overflow-hidden`}
                >
                  <span className="relative z-10 flex items-center justify-center">
                    {isLoading ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-3 h-4 w-4 text-white"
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
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Sending...
                      </>
                    ) : success ? (
                      "Link Sent"
                    ) : (
                      "Send Reset Link"
                    )}
                  </span>
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="text-center"
              >
                <button
                  onClick={onBackToLogin}
                  className="text-sm text-blue-400 hover:text-blue-300 transition-colors flex items-center justify-center mx-auto"
                >
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back to login
                </button>
              </motion.div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-center text-sm text-slate-500"
        >
          © {new Date().getFullYear()} Bytemasks, Inc. All rights reserved.
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ForgotPasswordPage;
