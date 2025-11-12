import React, { useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Mail, Github, Send } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { getCookie } from "cookies-next"; 
import { monitorBackend } from "../../utils/constants"; // Adjust the import path as necessary
import { useAuth } from "../context/Authcontext"; // Adjust the import path as necessary

  const ContactUsPage = ({ userName = "", userEmail = "" }) => {
  const [name, setName] = useState(userName);
  const [email, setEmail] = useState(userEmail);
  const [message, setMessage] = useState("");
  const [isEmailRevealed, setIsEmailRevealed] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const {user} = useAuth();
  const [loading, setLoading] = useState(false);



  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setSuccess("");
  setLoading(true); // right before axios call


  const token = getCookie('access_token'); 

  try {
    const payload = {
      name,
      email,
      message
    };
    console.log("📤 Sending payload:", payload);

    const response = await axios.post(
      `${monitorBackend}/contact-us?account_id=${user.account_id}&user_id=${user.user_id}`,  
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        withCredentials: true
      }
    );

    if (response.status === 200) {
      setSuccess("Message sent successfully.");
      console.log("✅ Sent:", response.data);
      setIsSubmitted(true);

    } else {
      throw new Error("Failed to send message");
    }
  } catch (err) {
    setError(err.response?.data?.detail || err.message || "Something went wrong.");
    console.error("❌ Error:", err);
  } finally {
    setLoading(false);
    setTimeout(() => setIsSubmitted(false), 5000);
  }
};

  const revealEmail = () => {
    setIsEmailRevealed(true);
  };

  // Dark mode color scheme
  const colors = {
    background: "#111827",
    text: "#f3f4f6",
    secondaryText: "#9ca3af",
    cardBg: "rgba(17, 24, 39, 0.5)",
    cardBorder: "#1f2937",
    inputBg: "#1f2937",
    inputBorder: "#374151",
    accent: "#9ca3af",
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-8 transition-colors duration-300"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: "Inter, sans-serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl mx-auto relative z-10"
      >
        {/* Title and Description */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r bg-gray-700 border-gray-600 hover:bg-gray-900 text-white"
          >
            Get in Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-xl mx-auto text-lg"
            style={{ color: colors.secondaryText }}
          >
            Have questions or want to discuss a project? Reach out through the
            form below or connect with us on our social channels.
          </motion.p>
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="backdrop-blur-sm rounded-xl p-4 shadow-lg transition-colors duration-300"
          style={{
            backgroundColor: colors.cardBg,
            borderColor: colors.cardBorder,
            borderWidth: "1px",
          }}
        >
          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div
                className="inline-flex items-center justify-center w-10 h-10 rounded-full mb-5"
                style={{ backgroundColor: "rgba(34, 197, 94, 0.2)" }}
              >
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  style={{ color: "#10b981" }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-2">Message Sent!</h3>
              <p style={{ color: colors.secondaryText }}>
                We'll get back to you soon.
              </p>
            </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="w-full space-y-6">
                {/* Error or Success Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center text-sm text-red-400"
                  >
                    {error}
                  </motion.div>
                )}

                {success && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center text-sm text-green-400"
                  >
                    {success}
                  </motion.div>
                )}

                {/* Name Field */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                    style={{ color: colors.secondaryText }}
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    className="w-full p-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    style={{
                      backgroundColor: colors.inputBg,
                      borderColor: colors.inputBorder,
                      color: colors.text,
                      borderWidth: "1px",
                      opacity: !!userName ? 0.6 : 1,
                      cursor: !!userName ? "not-allowed" : "auto",
                    }}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={!!userName}
                    required
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                    style={{ color: colors.secondaryText }}
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    className="w-full p-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    style={{
                      backgroundColor: colors.inputBg,
                      borderColor: colors.inputBorder,
                      color: colors.text,
                      borderWidth: "1px",
                      opacity: !!userName ? 0.6 : 1,
                      cursor: !!userName ? "not-allowed" : "auto",
                    }}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={!!userEmail}
                    required
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                    style={{ color: colors.secondaryText }}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    placeholder="Your message..."
                    rows={5}
                    className="w-full p-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    style={{
                      backgroundColor: colors.inputBg,
                      borderColor: colors.inputBorder,
                      color: colors.text,
                      borderWidth: "1px",
                    }}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gray-700 border-gray-600 hover:bg-gray-900 rounded-lg font-medium text-white shadow-lg hover:shadow-gray-500/20 transition-all"
                >
                  {loading ? (
                    <svg
                      className="animate-spin h-5 w-5 text-white"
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
                        d="M4 12a8 8 0 018-8v8H4z"
                      ></path>
                    </svg>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}

        </motion.div>

        {/* Footer Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <button
            onClick={revealEmail}
            className="flex items-center justify-center gap-2 mx-auto mb-6 text-sm hover:underline"
            style={{ color: colors.accent }}
          >
            <Mail size={16} />
            {isEmailRevealed
              ? "admin@bytemasks.com"
              : "Reveal our email address"}
          </button>

          <div className="flex justify-center space-x-6">
            <motion.a
              whileHover={{ y: -2 }}
              href="https://www.linkedin.com/company/bytemasks/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors"
              style={{ color: colors.secondaryText }}
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              href="https://x.com/ByteMasksLab"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors"
              style={{ color: colors.secondaryText }}
              aria-label="X (Twitter)"
            >
              <FaXTwitter size={20} />
            </motion.a>
          </div>

          <p
            className="text-sm mt-8"
            style={{ color: colors.secondaryText }}
          >
            © {new Date().getFullYear()} Bytemasks, Inc. All rights reserved.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ContactUsPage;