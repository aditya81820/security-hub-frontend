"use client";
import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import ProductCard from "./ProductCard";
import DeepIntercept from "./DeepIntercept";
import Footer from "./Footer";
import NexusPage from "./NexusPage";
import {
  ArrowUpRight,
  ArrowDownRight,
  Shield,
  ArrowRight,
  X,
  FlaskConical,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/Authcontext";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { safeFrontend } from "../../utils/constants";
import ContactUsPage from "./ContactUsPage";

function SecurityHub() {
  const [activeView, setActiveView] = useState("intercept");
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check if screen is mobile
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check
    checkIfMobile();

    // Add event listener for window resize
    window.addEventListener("resize", checkIfMobile);

    // Cleanup
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  // Product data for the main intercept view
  const [products] = useState([
    {
      id: 1,
      title: "AI Playground",
      status: "Enabled",
      description: "Multi-model chat environment with access to leading AI models and comprehensive monitoring.",
      longDescription: "",
      features: [
        "Prompt Library",
        "Multimodel",
        "High Security Mode",
      ],
    },
    {
      id: 2,
      title: "Monitor",
      status: "Enabled",
      description: "Centralized control for risk and compliance",
    },
    {
      id: 3,
      title: "Lab",
      status: "Enabled",
      description: "Real-time team workspace for shared prompt engineering and collaborative AI development.",
      features: [
       "Shared sessions",
        "Live messaging",
        "Team workspaces",
      ],
    },

    {
      id: 5,
      title: "Nexus",
      status: "Coming Soon",
      description: "AI-powered detection and control of shadow AI",
    },
  ]);

  const filteredProducts =
    user?.role === "standard"
      ? products.filter((p) => p.title === "AI Playground" || p.title === "Lab")
      : products;

  // Product data for the deep intercept view
  const [deepInterceptProducts] = useState([
    {
      id: 1,
      title: "Tunnel",
      status: "Disabled",
      description: "Threat detection and response proxy",
    },
    {
      id: 2,
      title: "Scan",
      status: " Disabled",
      description: "Scan models for vulnerabilities",
    },
    {
      id: 3,
      title: "Red Teaming",
      status: "Disabled",
      description: "Simulated adversarial attacks",
    },
    {
      id: 4,
      title: "Risk",
      status: "Disabled",
      description: "Mapping to AI risk frameworks",
    },
  ]);

  const handleNexusClick = () => {
    setActiveView("nexus");
  };

  /**
   * Handles navigation between different views
   * @param {string} path - The path to navigate to
   */
  const handleNavigation = (path) => {
    switch (path) {
      case "/Nexus":
        setActiveView("nexus");
        break;
      case "/intercept":
        setActiveView("intercept");
        break;
      case "/deep-intercept":
        setActiveView("deepIntercept");
        break;
      case "/contact-us":
        setActiveView("contactUs");
        break;
      case "/dashboard":
      default:
        setActiveView("intercept");
    }
  };

  // Animation variants
  const pageVariants = {
    initial: {
      opacity: 0,
      y: 20,
    },
    in: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    out: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.2,
        ease: "easeIn",
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "backOut",
      },
    }),
  };

  // Add this useEffect to detect page refresh
  useEffect(() => {
    const handleBeforeUnload = () => {
      setIsRefreshing(true);
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  // Redirect to login if not authenticated
  React.useEffect(() => {
    if (!isLoading && !user && window.location.pathname !== "/reset-password") {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-r from-slate-900 to-slate-700 overflow-hidden relative">
        {/* Glowy background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 left-1/4 w-40 h-40 rounded-full bg-slate-600 opacity-10 blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-slate-500 opacity-10 blur-3xl animate-pulse delay-300"></div>
        </div>
        {/* Logo with glow */}
        <div className="relative z-10 flex flex-col items-center justify-center mb-8">
          <div className="relative h-24 w-24 mb-6">
            <div className="absolute inset-0 rounded-full bg-blue-500/10 blur-xl animate-pulse"></div>
            <img
              src="https://bytemasks-bucket-repo.s3.us-east-1.amazonaws.com/BSH/assets/logo-nobg.png"
              alt="ByteMasks Logo"
              width={96}
              height={96}
              className="relative z-10 object-contain drop-shadow-[0_0_10px_rgba(96,165,250,0.3)]"
            />
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight">
            ByteMasks Hub
          </h1>
        </div>

        {/* Loading spinner using your GIF */}
        <div className="mt-6 z-10">
          <img
            src="/loading-gif.gif"
            alt="Loading..."
            width={60}
            height={60}
            className="drop-shadow-[0_0_8px_rgba(96,165,250,0.4)]"
          />
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-64 h-0.5 bg-slate-600 rounded-full overflow-hidden z-10">
          <div className="h-full bg-blue-400 rounded-full animate-progress"></div>
        </div>
        {/* Animation styles */}
        <style jsx global>{`
          @keyframes progress {
            0% {
              width: 0%;
            }
            100% {
              width: 100%;
            }
          }
          .animate-progress {
            animation: progress 2s linear forwards;
          }
        `}</style>
      </div>
    );
  }

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap"
        rel="stylesheet"
      />

      <AnimatePresence>
        {user && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Main layout container */}
            <main className="flex min-h-screen bg-slate-900 overflow-hidden">
              {/* Mobile overlay when sidebar is open */}
              {isMobile && isMobileOpen && (
                <div
                  className="fixed inset-0 bg-black/50 z-20"
                  onClick={() => setIsMobileOpen(false)}
                ></div>
              )}

              {/* Sidebar component */}
              <Sidebar
                onNavigate={handleNavigation}
                user={user}
                setUserName={setUserName}
                isMobileOpen={isMobileOpen}
                setIsMobileOpen={setIsMobileOpen}
              />

              {/* Main content area */}
              <div className="flex flex-col flex-1 md:ml-[250px]">
                {/* Header component */}
                <Header
                  user={user}
                  userName={userName}
                  setUserName={setUserName}
                  setIsMobileOpen={setIsMobileOpen}
                  userEmail={userEmail}
                  setUserEmail={setUserEmail}
                />

                {/* Dynamic content area with page transitions */}
                <div className="flex flex-col flex-1 p-4 md:p-8 lg:p-12">
                  <AnimatePresence mode="wait">
                    {/* Nexus Page View */}
                    {activeView === "nexus" ? (
                      <motion.div
                        key="nexus"
                        initial="initial"
                        animate="in"
                        exit="out"
                        variants={pageVariants}
                        className="flex-1"
                      >
                        <NexusPage />
                      </motion.div>
                    ) : /* Contact Us Page View */
                    activeView === "contactUs" ? (
                      <motion.div
                        key="contactUs"
                        initial="initial"
                        animate="in"
                        exit="out"
                        variants={pageVariants}
                        className="flex-1"
                      >
                        <ContactUsPage
                          userName={userName}
                          userEmail={userEmail}
                        />
                      </motion.div>
                    ) : // Intercept view
                    activeView === "intercept" ? (
                      <motion.div
                        key="intercept"
                        initial="initial"
                        animate="in"
                        exit="out"
                        variants={pageVariants}
                        className="flex-1 flex flex-col"
                      >
                        {/* Page header for standard user */}
                        {user?.role === "standard" ? (
                          <div className="text-center mb-12">
                            <motion.h1
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.1 }}
                              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 md:mb-4"
                            >
                              ByteMasks Hub
                            </motion.h1>
                            <motion.p
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.2 }}
                              className="text-slate-300 text-sm sm:text-base md:text-lg max-w-3xl mx-auto"
                            >
                              Manage all your products from one
                              centralized dashboard
                            </motion.p>
                          </div>
                        ) : (
                          <div className="text-center mb-12">
                            {" "}
                            <motion.h1
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.1 }}
                              className="text-3xl md:text-4xl font-bold text-white mb-2"
                            >
                              ByteMasks Hub
                            </motion.h1>
                            <motion.p
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.2 }}
                              className="text-slate-400 max-w-2xl mx-auto"
                            >
                              Manage all your products from one
                              centralized dashboard
                            </motion.p>
                          </div>
                        )}

                        {/* Product cards grid */}
                        <section className="flex-1 flex flex-col justify-center">
                          {user?.role === "standard" ? (
                            <div className="w-full max-w-4xl mx-auto px-2 sm:px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                              {filteredProducts.map((product, i) => (
                                <motion.div
                                  key={product.id}
                                  custom={i}
                                  initial="hidden"
                                  animate="visible"
                                  variants={cardVariants}
                                  className="flex"
                                >
                                  <div className="w-full min-h-[350px] p-6 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
                                    <div className="flex justify-between items-start w-full mb-4">
                                      <div className="p-3 rounded-lg bg-slate-700/50 text-blue-400">
                                        {product.title === "AI Playground" ? (
                                          <Shield className="w-6 h-6" />
                                        ) : (
                                          <FlaskConical className="w-6 h-6" />
                                        )}
                                      </div>
                                      <span
                                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                                          product.status === "Enabled" ||
                                          product.status === "Active"
                                            ? "bg-emerald-900/50 text-emerald-400"
                                            : "bg-blue-900/50 text-blue-400"
                                        }`}
                                      >
                                        {product.status}
                                      </span>
                                    </div>

                                    <div className="flex flex-col items-start text-left flex-grow">
                                      <h2 className="text-2xl font-bold text-white mb-3">
                                        {product.title}
                                      </h2>

                                      <p className="text-sm text-slate-300 mb-4">
                                        {product.description}
                                      </p>

                                      {product.features && (
                                        <div className="flex flex-wrap gap-3 w-full mb-4 mt-4">
                                          {product.features.map(
                                            (feature, index) => (
                                              <span
                                                key={index}
                                                className="text-xs px-3 py-1.5 bg-slate-700/50 text-slate-300 rounded-full"
                                              >
                                                {feature.split(":")[0]}
                                              </span>
                                            )
                                          )}
                                        </div>
                                      )}
                                    </div>

                                    <button
                                      onClick={() => {
                                        if (product.title === "AI Playground") {
                                          window.open(
                                            `${safeFrontend}/`,
                                            "_blank"
                                          );
                                        } else if (product.title === "Lab") {
                                          window.open(
                                            `${safeFrontend}/lab`,
                                            "_blank"
                                          );
                                        }
                                      }}
                                      className="flex gap-2 items-center px-4 py-2 text-sm font-medium text-blue-400 bg-blue-900/20 rounded-lg cursor-pointer hover:bg-blue-900/30 transition-colors group mt-auto w-full justify-center"
                                    >
                                      <span>
                                        {product.title === "AI Playground"
                                          ? "View AI Playground Dashboard"
                                          : "Explore Lab"}
                                      </span>
                                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 w-full max-w-6xl mx-auto px-2 sm:px-4">
                              {filteredProducts.map((product, i) => (
                                <motion.div
                                  key={product.id}
                                  custom={i}
                                  initial="hidden"
                                  animate="visible"
                                  e
                                  variants={cardVariants}
                                  className="flex"
                                >
                                  <ProductCard
                                    title={product.title}
                                    status={product.status}
                                    description={product.description}
                                    onNexusClick={
                                      product.title === "Nexus"
                                        ? handleNexusClick
                                        : undefined
                                    }
                                  />
                                </motion.div>
                              ))}
                            </div>
                          )}

                          {/* Navigation to Deep Intercept - Only show for non-standard users */}
                          {user?.role !== "standard" && (
                            <div className="mt-16 text-center">
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setActiveView("deepIntercept")}
                                className="inline-flex items-center text-indigo-400 hover:text-indigo-300 transition-colors duration-200 mb-1"
                              >
                                <span className="mr-2">
                                  Go to Deep Intercept
                                </span>
                                <ArrowUpRight className="h-5 w-5 text-indigo-400/70" />
                              </motion.button>
                            </div>
                          )}
                        </section>
                      </motion.div>
                    ) : // Deep Intercept view
                    activeView === "deepIntercept" ? (
                      <motion.div
                        key="deepIntercept"
                        initial="initial"
                        animate="in"
                        exit="out"
                        variants={pageVariants}
                        className="flex-1 flex flex-col"
                      >
                        {/* Page header */}
                        <div className="text-center mb-12">
                          {" "}
                          <motion.h1
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-4xl font-bold text-white mb-2"
                          >
                            ByteMasks Hub
                          </motion.h1>
                          <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-slate-400 max-w-2xl mx-auto"
                          >
                            Manage all your products from one
                            centralized dashboard
                          </motion.p>
                        </div>

                        {/* Deep Intercept product cards */}
                        <section className="flex-1 flex flex-col justify-center">
                          {" "}
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 max-w-7xl w-full px-2 md:px-4 mx-auto">
                            {deepInterceptProducts.map((product, i) => (
                              <motion.div
                                key={product.id}
                                custom={i}
                                initial="hidden"
                                animate="visible"
                                variants={cardVariants}
                                className="mb-2"
                              >
                                <DeepIntercept
                                  title={product.title}
                                  status={product.status}
                                  description={product.description}
                                />
                              </motion.div>
                            ))}
                          </div>
                          {/* Navigation back to main Intercept view */}
                          <div className="mt-16 text-center">
                            {" "}
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setActiveView("intercept")}
                              className="inline-flex items-center text-slate-400 hover:text-slate-300 transition-colors duration-200"
                            >
                              <span>Go to Intercept</span>
                              <ArrowUpRight className="h-5 w-5 text-slate-400/70 mr-2" />
                            </motion.button>
                          </div>
                        </section>
                      </motion.div>
                    ) : (
                      // Default view (fallback)
                      <motion.div
                        key="default"
                        initial="initial"
                        animate="in"
                        exit="out"
                        variants={pageVariants}
                        className="flex-1"
                      >
                        <div className="text-center mb-12">
                          <motion.h1
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-4xl font-bold text-white mb-2"
                          >
                            ByteMasks Hub
                          </motion.h1>
                          <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-slate-400 max-w-2xl mx-auto"
                          >
                            Manage all your products from one
                            centralized dashboard
                          </motion.p>
                        </div>
                        <section className="flex-1 flex items-center justify-center">
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
                            {deepInterceptProducts.map((product, i) => (
                              <motion.div
                                key={product.id}
                                custom={i}
                                initial="hidden"
                                animate="visible"
                                variants={cardVariants}
                                className="flex"
                              >
                                <DeepIntercept
                                  title={product.title}
                                  status={product.status}
                                  description={product.description}
                                />
                              </motion.div>
                            ))}
                          </div>
                        </section>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Footer component */}
                <Footer />
              </div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default SecurityHub;
