"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, ChevronDown, Check } from "lucide-react";
import { monitorBackend } from "../../utils/constants";
import Image from 'next/image';
import TermsPolicy from "./TermsPolicy";


const SignUpPage = ({ onSignupSuccess, onBackToLogin }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [requestSent, setRequestSent] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showTermsPopup, setShowTermsPopup] = useState(false);



  // Function to validate email against common free providers
  const validateEmail = (email) => {
    const blockedDomains = [
      /@gmail\./i,
      /@yahoo\./i,
      /@outlook\./i,
      /@hotmail\./i,
      /@protonmail\./i,
      /@aol\./i,
      /@icloud\./i,
      /@mail\./i,
      /@yandex\./i,
    ];

    return !blockedDomains.some((regex) => regex.test(email));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Validate form inputs
      if (!firstName || !email) {
        throw new Error("Please fill in all required fields");
      }

      // if (!validateEmail(email)) {
      //   throw new Error("Please use your company email address");
      // }

      // Prepare the data for API
      const requestData = {
        first_name: firstName,
        last_name: lastName,
        email: email,
        is_accepted_policy: termsAccepted,
      };

      // Call your API endpoint
      const response = await fetch(
        `${monitorBackend}/p-users/auto-signup`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Signup request failed");
      }

      // If successful, show success state
      setRequestSent(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center bg-slate-900 p-4 ">
      {/* Terms Policy Component */}
      <TermsPolicy 
        showTermsPopup={showTermsPopup}
        setShowTermsPopup={setShowTermsPopup}
        termsAccepted={termsAccepted}
        setTermsAccepted={setTermsAccepted}
      />
      
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-20">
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

      {/* Main signup container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-md"
      >
        {requestSent ? (
          <div className="relative w-full max-w-md">
            <div className="relative overflow-hidden rounded-xl backdrop-blur-lg bg-slate-800/50 border border-slate-700/50 shadow-xl p-8">
              <div className="flex flex-col items-center justify-center h-full">
                {/* Animated checkmark circle */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                  }}
                  className="mb-6 flex items-center justify-center w-20 h-20 rounded-full bg-green-500/10 border border-green-400/30"
                >
                  <svg
                    className="h-10 w-10 text-green-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </motion.div>

                {/* Verification text */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-center mb-8"
                >
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Verification e-mail has been sent to your registered
                    address.
                    <br />
                    Please verify your e-mail within{" "}
                    <span className="font-medium text-blue-400">7 days</span>.
                  </p>
                </motion.div>

                {/* Back to login button */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="w-full max-w-xs"
                >
                  <button
                    onClick={onBackToLogin}
                    className="w-full py-2.5 px-4 rounded-lg font-medium text-sm tracking-wide transition-all 
                      bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 
                      text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow"
                  >
                    Back to Login
                  </button>
                </motion.div>
              </div>
            </div>

            {/* Footer - only shown in success state */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-4 text-center text-xs text-slate-500"
            >
              © {new Date().getFullYear()} Bytemasks, Inc. All rights reserved.
            </motion.div>
          </div>
        ) : (
          /* Regular signup form */
          <div className="relative rounded-xl backdrop-blur-lg bg-slate-800/50 border border-slate-700/50 shadow-xl">
            {/* Separate container for the animated border */}
            <div className="absolute inset-0 overflow-hidden rounded-xl">
              <motion.div
                className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </div>

            {/* Main content container with overflow-visible */}
            <div className="relative overflow-visible p-6">
              <div className="text-center mb-4">
                <motion.div
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="mb-3"
                >
                  <div className="relative inline-block">
                    <div className="absolute inset-0 rounded-full bg-gray-500 blur-xl opacity-20"></div>
                    <div className="relative flex items-center justify-center w-12 h-12 mx-auto rounded-xl bg-gray-700/80 border border-gray-600/50">
                      <img
                        src="https://bytemasks-bucket-repo.s3.us-east-1.amazonaws.com/BSH/assets/logo-nobg.png"
                        alt="Company Logo"
                        width={24}  // matches your h-6 (6 * 4 = 24px)
                        height={24} // matches your w-6 (6 * 4 = 24px)
                        className="object-contain"
                      />
                    </div>
                  </div>
                </motion.div>

                <motion.h1
                  initial={{ y: 5, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-xl font-bold text-white mb-1"
                >
                  Create Account
                </motion.h1>

                <motion.p
                  initial={{ y: 5, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-slate-400 text-xs"
                >
                  Request access to ByteMasks platform
                </motion.p>
              </div>

              <form onSubmit={handleSignup}>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <motion.div
                    initial={{ y: 5, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      First Name *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-3 w-3 text-slate-500" />
                      </div>
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-xs bg-slate-800/70 border border-slate-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all"
                        placeholder="John"
                        required
                      />
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ y: 5, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.45 }}
                  >
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      Last Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-3 w-3 text-slate-500" />
                      </div>
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-xs bg-slate-800/70 border border-slate-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all"
                        placeholder="Wilson"
                      />
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ y: 5, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mb-3"
                >
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    Email *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-3 w-3 text-slate-500" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs bg-slate-800/70 border border-slate-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all"
                      placeholder="your@company.com"
                      required
                    />
                  </div>
                </motion.div>
               
               {/* terms and conditions section */}
                <motion.div
                  initial={{ y: 5, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mb-4"
                >
                  <div className="flex items-center">
                    <button
                      type="button"
                      onClick={() => setTermsAccepted(!termsAccepted)}
                      className={`mt-1 w-4 h-4 rounded-md border flex items-center justify-center mr-2 flex-shrink-0 ${
                        termsAccepted
                          ? "bg-blue-500 border-blue-500"
                          : "bg-slate-700/50 border-slate-600 hover:border-slate-400"
                      }`}
                    >
                      {termsAccepted && <Check className="w-3 h-3 text-white" />}
                    </button>
                    <div className="text-xs text-slate-400 flex items-center">
                      <span>I agree to the </span>
                      <button
                        type="button"
                        onClick={() => setShowTermsPopup(true)}
                        className="text-blue-400 hover:text-blue-300 inline-flex items-center"
                      >
                        Terms and Privacy Policy
                        <ChevronDown className="w-3 h-3 ml-0.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
               
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mb-3 overflow-hidden"
                    >
                      <div className="p-2 bg-red-900/30 text-red-300 rounded-lg text-xs border border-red-800/50 flex items-start">
                        <svg
                          className="h-3 w-3 mt-0.5 mr-1.5 flex-shrink-0"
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

               <motion.div
                  initial={{ y: 5, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mb-3"
                >
                  <button
                    type="submit"
                    disabled={isLoading || !termsAccepted}
                    className={`w-full py-2 px-4 rounded-lg font-medium text-xs tracking-wide transition-all ${
                      isLoading
                        ? "bg-blue-700/50 cursor-not-allowed"
                        : !termsAccepted
                        ? "bg-slate-700/50 cursor-not-allowed text-slate-500"
                        : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500"
                    } text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 relative overflow-hidden`}
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      {isLoading ? (
                        <>
                          <svg
                            className="animate-spin -ml-1 mr-2 h-3 w-3 text-white"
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
                          Sending request...
                        </>
                      ) : (
                        "Sign Up Request"
                      )}
                    </span>
                  </button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                  className="text-center"
                >
                  <p className="text-xs text-slate-500">
                    Already have an account?{" "}
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        onBackToLogin();
                      }}
                      className="text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      Sign in
                    </a>
                  </p>
                </motion.div>
              </form>
            </div>
          </div>
        )}

        {/* Footer - only shown in form state */}
        {!requestSent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-4 text-center text-xs text-slate-500"
          >
            © {new Date().getFullYear()} Bytemasks, Inc. All rights reserved.
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default SignUpPage;