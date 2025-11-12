import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { getCookie } from "cookies-next";
import { useAuth } from '@/context/Authcontext'
import { User, X, Check, Mail, Smartphone, Building, Tag, MapPin, Users, Phone } from "lucide-react";
import { monitorBackend } from "../../utils/constants";

const EditProfileForm = ({ onClose, setUserName }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    department: "",
    otherDepartment: "",
    manager: "",
    country: "",
    phoneNumber: "", // was missing
    tags: "",  
    
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showOtherDepartment, setShowOtherDepartment] = useState(false);
  const [showOtherCountry, setShowOtherCountry] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user} = useAuth();

  const departments = [
    "IT",
    "Finance",
    "Sales",
    "Marketing",
    "Human Resources",
    "Operations",
    "Management",
    "Customer Support",
    "Research & Development",
    "Other"
  ];

  const countries = [
    "United States",
    "Canada",
    "United Kingdom",
    "Germany",
    "France",
    "Australia",
    "Japan",
    "India",
    "Brazil",
    "South Africa",
    "Other"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === "department") {
      setShowOtherDepartment(value === "Other");
      if (value !== "Other") {
        setFormData(prev => ({
          ...prev,
          [name]: value,
          otherDepartment: ""
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          [name]: value
        }));
      }
    } else if (name === "country") {
      setShowOtherCountry(value === "Other");
      if (value !== "Other") {
        setFormData(prev => ({
          ...prev,
          [name]: value,
          otherCountry: ""
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          [name]: value
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

//  Api call to update user profile
  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  setError("");
  setSuccess("");

  const token = getCookie('access_token');

  try {
    // Validation - only first and last name are mandatory
    if (!formData.firstName || !formData.lastName) {
      throw new Error("First name and last name are required");
    }

    // Prepare final department and country values
    const finalDepartment = formData.department === "Other" ? formData.otherDepartment : formData.department;
    const finalCountry = formData.country === "Other" ? formData.otherCountry : formData.country;

    const payload = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      manager: formData.manager,
      department: finalDepartment,
      country: finalCountry,
      tags: formData.tags,
      phone_number: formData.phoneNumber
    };

    const response = await axios.patch(
      `${monitorBackend}/users/${user.user_id}?account_id=${user.account_id}`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        withCredentials: true
      }
    );

    if (response.status === 200 || response.status === 204) {
      setSuccess("Profile updated successfully");
      setUserName(response.data.first_name)
      setTimeout(() => onClose(), 3000);
    } else {
      throw new Error("Failed to update profile");
    }
  } catch (err) {
    setError(err.response?.data?.detail || err.message);
  } finally {
    setIsLoading(false);
  }
};

// Fetch user info
 useEffect(() => {
  const token = getCookie('access_token');
  if (!token) {
    setError("Authentication token is missing.");
    return;
  }

  if (!user.user_id || !user.account_id) {
    setError("User data is not available.");
    return;
  }

  const fetchUserInfo = async () => {
    try {
      const response = await axios.get(
        `${monitorBackend}/users/user-info/${user.user_id}?account_id=${user.account_id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
          withCredentials: true,
        }
      );

      if (response.status === 200 && response.data) {
        const data = response.data;
        setFormData({
          firstName: data.first_name || "",
          lastName: data.last_name || "",
          department: data.department || "",
          manager: data.manager || "",
          country: data.country || "",
          tags: data.tags || "",
          phoneNumber: data.Phone || "",
        });
      } else {
        setError("Failed to fetch user data.");
      }
    } catch (err) {
      setError("Error fetching user data: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchUserInfo();
}, [user]);


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/30">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-sm"
      >
        <div className="relative overflow-hidden rounded-xl bg-slate-800/90 border border-slate-700/50 shadow-xl">
          <div className="p-5">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-white">Edit Profile</h2>
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="space-y-3">
                {/* First Name and Last Name in same row */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                        <User className="h-3.5 w-3.5 text-slate-500" />
                      </div>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full pl-8 pr-3 py-2 text-xs bg-slate-800/70 border border-slate-700/50 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all"
                        placeholder="First name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                        <User className="h-3.5 w-3.5 text-slate-500" />
                      </div>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full pl-8 pr-3 py-2 text-xs bg-slate-800/70 border border-slate-700/50 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all"
                        placeholder="Last name"
                      />
                    </div>
                  </div>
                </div>

                {/* Department */}
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    Department
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                      <Building className="h-3.5 w-3.5 text-slate-500" />
                    </div>
                    <select
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      className="w-full pl-8 pr-6 py-2 text-xs bg-slate-800/70 border border-slate-700/50 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all appearance-none"
                    >
                      <option value="">Select department</option>
                      {departments.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                      <svg
                        className="h-3.5 w-3.5 text-slate-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Other Department Input - Conditionally Rendered */}
                {showOtherDepartment && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="relative">
                      <input
                        type="text"
                        name="otherDepartment"
                        value={formData.otherDepartment}
                        onChange={handleChange}
                        className="w-full pl-3 pr-3 py-2 text-xs bg-slate-800/70 border border-slate-700/50 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all"
                        placeholder="Specify department"
                      />
                    </div>
                  </motion.div>
                )}

                {/* Manager */}
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    Manager
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                      <Users className="h-3.5 w-3.5 text-slate-500" />
                    </div>
                    <input
                      type="text"
                      name="manager"
                      value={formData.manager}
                      onChange={handleChange}
                      className="w-full pl-8 pr-3 py-2 text-xs bg-slate-800/70 border border-slate-700/50 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all"
                      placeholder="Manager's name"
                    />
                  </div>
                </div>
               
                {/* Phone Number */}
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                      <Phone className="h-3.5 w-3.5 text-slate-500" />
                    </div>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      className="w-full pl-8 pr-3 py-2 text-xs bg-slate-800/70 border border-slate-700/50 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all"
                      placeholder="Phone number"
                    />
                  </div>
                </div>

                {/* Country */}
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    Country
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                      <MapPin className="h-3.5 w-3.5 text-slate-500" />
                    </div>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full pl-8 pr-6 py-2 text-xs bg-slate-800/70 border border-slate-700/50 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all appearance-none"
                    >
                      <option value="">Select country</option>
                      {countries.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                      <svg
                        className="h-3.5 w-3.5 text-slate-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Other Country Input - Conditionally Rendered */}
                {showOtherCountry && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="relative">
                      <input
                        type="text"
                        name="otherCountry"
                        value={formData.otherCountry}
                        onChange={handleChange}
                        className="w-full pl-3 pr-3 py-2 text-xs bg-slate-800/70 border border-slate-700/50 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500/30 focus:border-blue-500 text-white placeholder-slate-500 transition-all"
                        placeholder="Specify country"
                      />
                    </div>
                  </motion.div>
                )}
                
            </div>

              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mt-3 overflow-hidden"
                  >
                    <div className="p-2 bg-red-900/30 text-red-300 rounded-md text-xs border border-red-800/50 flex items-start">
                      <svg
                        className="h-3.5 w-3.5 mt-0.5 mr-1.5 flex-shrink-0"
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
                    className="mt-3 overflow-hidden"
                  >
                    <div className="p-2 bg-green-900/30 text-green-300 rounded-md text-xs border border-green-800/50 flex items-start">
                      <Check className="h-3.5 w-3.5 mt-0.5 mr-1.5 flex-shrink-0" />
                      <span>{success}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-4">
                <button
                  type="submit"
                  disabled={isLoading || success}
                  className={`w-full py-2 px-4 rounded-md font-medium text-xs tracking-wide transition-all ${
                    isLoading || success
                      ? "bg-blue-700/50 cursor-not-allowed"
                      : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500"
                  } text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50 relative overflow-hidden`}
                >
                  <span className="relative z-10 flex items-center justify-center">
                    {isLoading ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-2 h-3.5 w-3.5 text-white"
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
                      "Profile Updated"
                    ) : (
                      "Update Profile"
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

export default EditProfileForm;