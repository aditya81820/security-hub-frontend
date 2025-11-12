import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Key, X, Check, Eye, EyeOff } from "lucide-react";
import axios from "axios";
import { useAuth } from "@/context/Authcontext";
import { getCookie } from "cookies-next";
import { monitorBackend } from "../../utils/constants";

const ResetPasswordForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState({
    old: false,
    new: false,
    confirm: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const {user} = useAuth();
  const userId = user?.user_id || getCookie('userId');
  const accountId = user?.account_id || getCookie('accountId');
  const token = getCookie('access_token');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const toggleShowPassword = (field) => {
    setShowPassword(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  setError("");
  setSuccess("");

  try {
    // Validation
    if (!formData.oldPassword || !formData.newPassword || !formData.confirmPassword) {
      throw new Error("All fields are required");
    }

    if (formData.newPassword !== formData.confirmPassword) {
      throw new Error("New passwords don't match");
    }

    if (formData.oldPassword === formData.newPassword) {
      throw new Error("New password must be different from current password");
    }

    if (!token) {
      throw new Error("Please log in to continue. No authentication token found.");
    }

    if (!userId) {
      throw new Error("User information not found. Please log in again.");
    }

    if (!accountId) {
      throw new Error("Account information not found. Please log in again.");
    }

    const response = await axios.post(
      `${monitorBackend}/password/update-password?account_id=${accountId}&user_id=${userId}`,
      {
        current_password: formData.oldPassword,
        new_password: formData.newPassword
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        withCredentials: true
      }
    );

    if (response.status === 200) {
      setSuccess("Password changed successfully");
      setFormData({
        oldPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
      setTimeout(() => onClose(), 3000);
    }
  } catch (err) {
    if (err.response?.status === 401) {
      setError("Session expired. Please log in again.");
    } else {
      setError(err.response?.data?.message || err.message || "Failed to update password");
    }
  } finally {
    setIsLoading(false);
  }
};
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/30">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-md"
      >
        <div className="relative overflow-hidden rounded-xl bg-slate-800/90 border border-slate-700/50 shadow-xl">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">Reset Password</h2>
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                {/* Old Password */}
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Current Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Key className="h-4 w-4 text-slate-500" />
                    </div>
                    <input
                      type={showPassword.old ? "text" : "password"}
                      name="oldPassword"
                      value={formData.oldPassword}
                      onChange={handleChange}
                      className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-800/70 border border-slate-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all"
                      placeholder="Enter current password"
                    />
                    <button
                      type="button"
                      onClick={() => toggleShowPassword("old")}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300"
                    >
                      {showPassword.old ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* New Password */}
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    New Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Key className="h-4 w-4 text-slate-500" />
                    </div>
                    <input
                      type={showPassword.new ? "text" : "password"}
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleChange}
                      className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-800/70 border border-slate-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all"
                      placeholder="Enter new password"
                    />
                    <button
                      type="button"
                      onClick={() => toggleShowPassword("new")}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300"
                    >
                      {showPassword.new ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* Confirm New Password */}
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Key className="h-4 w-4 text-slate-500" />
                    </div>
                    <input
                      type={showPassword.confirm ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-800/70 border border-slate-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all"
                      placeholder="Confirm new password"
                    />
                    <button
                      type="button"
                      onClick={() => toggleShowPassword("confirm")}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300"
                    >
                      {showPassword.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mt-4 overflow-hidden"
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
                    className="mt-4 overflow-hidden"
                  >
                    <div className="p-3 bg-green-900/30 text-green-300 rounded-lg text-sm border border-green-800/50 flex items-start">
                      <Check className="h-4 w-4 mt-0.5 mr-2 flex-shrink-0" />
                      <span>{success}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-6">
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
                        Updating...
                      </>
                    ) : success ? (
                      "Password Updated"
                    ) : (
                      "Change Password"
                    )}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ResetPasswordForm;