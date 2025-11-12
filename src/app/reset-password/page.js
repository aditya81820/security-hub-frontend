"use client";
import { useState ,Suspense } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { monitorBackend } from "../../../utils/constants";

function ResetPasswordContext() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  // In your ResetPasswordPage component
const searchParams = useSearchParams();
const token = searchParams.get("token");
const isForgotPassword = searchParams.get("is_forgot_email") === "True";

const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  setError("");

  if (password !== confirmPassword) {
    setError("Passwords do not match");
    setIsLoading(false);
    return;
  }

  try {
    console.log("Submitting password reset for token:", token);
    
    // Determine which API endpoint to call based on the flow
    const endpoint = isForgotPassword 
      ? `${monitorBackend}/password/forgot-password-reset`
      : `${monitorBackend}/p-users/reset-password`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        token: token,
        new_password: password
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Password reset failed');
    }

    setIsSubmitted(true);
    
    // Show appropriate success message based on flow
    if (isForgotPassword) {
      // Redirect to login after 3 seconds for forgot password flow
      setTimeout(() => router.push('/login'), 3000);
    } else {
      // Show pending approval message for registration flow
      setTimeout(() => router.push('/login'), 20000);
    }

  } catch (err) {
    setError(err.message || "Password reset failed. Please try again.");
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
            {isSubmitted ? (
              <div className="text-center">
              <motion.div
                initial={{ y: 5, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mb-6"
              >
                <p className="text-slate-100 text-lg font-medium mb-4">
                  {isForgotPassword 
          ? "Your password has been updated successfully."
          : "Thank you for verifying your account."}
                </p>
                <p className="text-slate-400 text-sm">
                  {isForgotPassword
          ? "You can now login with your new password."
          : "Your password has been created successfully. Please go back and sign in to start using ByteMasks seamlessly."}
                </p>
              </motion.div>
              <Link
                href="/login"
                className="inline-block py-2 px-4 rounded-lg font-medium text-sm bg-blue-600 hover:bg-blue-500 text-white transition-colors"
              >
                Go to Login
              </Link>
            </div>
            ) : (
              <>
                <div className="text-center mb-6">
                  <motion.h1
                    initial={{ y: 5, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-2xl font-bold text-white mb-1"
                  >
                    Reset Password
                  </motion.h1>
                  <motion.p
                    initial={{ y: 5, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-slate-400 text-sm"
                  >
                    Enter your new password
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
                      New Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-4 w-4 text-slate-500" />
                      </div>
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-800/70 border border-slate-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all"
                        placeholder="••••••••"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-slate-500 hover:text-blue-400 transition-colors" />
                        ) : (
                          <Eye className="h-4 w-4 text-slate-500 hover:text-blue-400 transition-colors" />
                        )}
                      </button>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ y: 5, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mb-5"
                  >
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-4 w-4 text-slate-500" />
                      </div>
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-800/70 border border-slate-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all"
                        placeholder="••••••••"
                        required
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4 text-slate-500 hover:text-blue-400 transition-colors" />
                        ) : (
                          <Eye className="h-4 w-4 text-slate-500 hover:text-blue-400 transition-colors" />
                        )}
                      </button>
                    </div>
                  </motion.div>

                  {error && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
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

                  <motion.div
                    initial={{ y: 5, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mb-4"
                  >
                    <button
                      type="submit"
                      disabled={isLoading}
                      className={`w-full py-2.5 px-4 rounded-lg font-medium text-sm tracking-wide transition-all ${
                        isLoading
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
                            Processing...
                          </>
                        ) : (
                          "Reset Password"
                        )}
                      </span>
                    </button>
                  </motion.div>
                </form>
              </>
            )}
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
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResetPasswordContext />
    </Suspense>
  );
}
