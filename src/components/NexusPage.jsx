// app/nexus/page.js
"use client";
import React, { useState, useRef } from "react";
import { ArrowRight, Download, Eye, Shield, Settings, ChevronDown, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from 'next/image';

const NexusPage = () => {
  const [selectedBrowser, setSelectedBrowser] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const cardRefs = useRef([]);
  
  const browsers = [
    { 
      name: "Chrome", 
      logo: "/chrome.svg.svg",
      description: "Add Nexus to Chrome for comprehensive Shadow AI monitoring and control in your browsing experience."
    },
    { 
      name: "Safari", 
      logo: "/safari.svg.svg",
      description: "Enhance your Safari browser with Nexus to detect and manage Shadow AI usage across your organization."
    },
    { 
      name: "Firefox", 
      logo: "/firefox.svg.svg",
      description: "Get Firefox protection with Nexus to identify potential risks from Shadow AI applications."
    },
    { 
      name: "Edge", 
      logo: "/edge.svg.png",
      description: "Microsoft Edge users can now leverage Nexus for granular control over Shadow AI implementations."
    }
  ];

  const features = [
    { icon: <Eye className="h-5 w-5" />, text: "Discover Shadow AI usage" },
    { icon: <Shield className="h-5 w-5" />, text: "Identify potential risks" },
    { icon: <Settings className="h-5 w-5" />, text: "Implement granular controls" },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const modalVariants = {
    hidden: { 
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.2 }
    },
    visible: { 
      opacity: 1,
      scale: 1,
      transition: { 
        type: "spring",
        damping: 20,
        stiffness: 300,
        mass: 0.5
      }
    },
    exit: { 
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.2 }
    }
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  // Layout animation for the selected card
  const layoutTransition = {
    type: "spring",
    stiffness: 300,
    damping: 30,
    mass: 0.5
  };

  const handleBrowserSelect = (browser, index) => {
    setActiveIndex(index);
    setSelectedBrowser(browser);
    setIsExpanded(true);
  };

  const handleCloseExpanded = () => {
    setIsExpanded(false);
    setTimeout(() => {
      setSelectedBrowser(null);
      setActiveIndex(null);
    }, 500);
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Main Content */}
      <div className="mb-8 px-4">
        <div className="max-w-7xl mx-auto w-full flex flex-col justify-center">
          {/* Main Heading*/}
          <div className="mb-5 px-4">
            <div className="flex flex-col items-center space-y-6 pb-2 pt-0">
              <h1 className="text-3xl md:text-4xl font-bold text-white text-center leading-tight">
                Nexus Browser Extension
              </h1>
              <p className="text-slate-400 max-w-2xl mx-auto text-center text-lg leading-relaxed">
                A cutting-edge solution that provides unparalleled discovery and
                control of Shadow AI. Gain granular visibility to understand the
                scope of Shadow AI usage.
              </p>
              
              {/* Coming Soon Badge */}
              <div className="px-4 py-2 mb-0 bg-blue-900/30 text-blue-400 rounded-full border border-blue-700/50 text-sm font-medium">
                Coming Soon
              </div>
            </div>
          </div>

          {/* Feature Highlights */}
          <motion.div 
            className="flex justify-center gap-6 mb-10 flex-wrap px-4"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                className="flex items-center bg-slate-800 px-6 py-3 rounded-full border border-slate-700 hover:bg-slate-700/50 transition-all duration-300"
                whileHover={{ y: -5, scale: 1.05 }}
              >
                <span className="text-blue-400 mr-3">{feature.icon}</span>
                <span className="text-slate-200 text-base font-medium">
                  {feature.text}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Browser Grid */}
          <div className="max-w-6xl mx-auto w-full px-4 mb-12 relative">
            {/* Grid View */}
            <motion.div 
              className={`grid grid-cols-2 lg:grid-cols-4 gap-8`}
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {browsers.map((browser, index) => (
                <motion.div 
                  key={index} 
                  className="group relative h-full"
                  variants={cardVariants}
                  whileHover={{ y: -8 }}
                  ref={el => cardRefs.current[index] = el}
                  layoutId={`card-${index}`}
                  transition={isExpanded ? layoutTransition : { duration: 0.15 }}
                  style={{
                    zIndex: activeIndex === index ? 100 : 1,
                    scale: isExpanded && activeIndex !== index ? 0.9 : 1,
                    opacity: isExpanded && activeIndex !== index ? 0.7 : 1
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-900/0 via-blue-900/20 to-blue-900/0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

                  <div className="relative bg-slate-800/70 backdrop-blur-sm border border-slate-700 rounded-xl p-6 flex flex-col items-center transition-all duration-500 group-hover:border-blue-500 h-full overflow-hidden space-y-4">
                    {/* Blur overlay */}
                    <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm z-20 flex items-center justify-center rounded-xl">
                      <div className="text-center p-4">
                        <div className="text-blue-400 font-medium mb-2">Coming Soon</div>
                        <div className="text-slate-400 text-sm">Extension not yet available</div>
                      </div>
                    </div>
                    
                    <motion.div 
                      className="relative bg-slate-700/50 p-5 rounded-lg mb-2 group-hover:bg-slate-600/50 transition-all duration-500"
                      whileHover={{ rotate: 2, scale: 1.05 }}
                    >
                      <img
                        src={browser.logo}
                        alt={browser.name}
                        width={56}  // matches your h-6 (6 * 4 = 24px)
                        height={56} // matches your w-6 (6 * 4 = 24px)
                        className="object-contain relative z-10"
                      />
                    </motion.div>

                    <h3 className="text-lg font-medium text-slate-200 text-center">
                      {browser.name}
                    </h3>

                    <motion.button 
                      onClick={() => handleBrowserSelect(browser, index)}
                      className="w-full flex items-center justify-center px-4 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium mt-auto"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      <span className="text-sm">Add to {browser.name}</span>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Expanded Modal View */}
      <AnimatePresence>
        {isExpanded && selectedBrowser && (
          <motion.div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={backdropVariants}
          >
            <div 
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
              onClick={handleCloseExpanded}
            />
            
            <motion.div 
              className="relative max-w-md w-full bg-slate-800 rounded-xl border border-slate-700 shadow-2xl overflow-hidden"
              variants={modalVariants}
              layoutId={`card-${activeIndex}`}
            >
              {/* Blur overlay for modal */}
              <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm z-20 flex items-center justify-center rounded-xl">
                <div className="text-center p-6">
                  <div className="text-blue-400 text-xl font-medium mb-3">Coming Soon</div>
                  <div className="text-slate-300 mb-4">The {selectedBrowser.name} extension will be available soon</div>
                  <button 
                    onClick={handleCloseExpanded}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium"
                  >
                    Got it
                  </button>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-slate-700/50 p-4 rounded-lg">
                      <img
                        src={selectedBrowser.logo} 
                        alt={selectedBrowser.name}
                        width={48}  // matches your h-6 (6 * 4 = 24px)
                        height={48} // matches your w-6 (6 * 4 = 24px)
                        className="object-contain"
                      />
                    </div>
                    <h2 className="text-2xl font-bold text-white">
                      {selectedBrowser.name} Extension
                    </h2>
                  </div>
                  <button 
                    onClick={handleCloseExpanded}
                    className="text-slate-400 hover:text-slate-200"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
                
                <div className="mb-8">
                  <p className="text-slate-300 mb-6">
                    {selectedBrowser.description}
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-3">
                      <Eye className="h-5 w-5 text-blue-400" />
                      <span className="text-slate-300">Real-time Shadow AI detection</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Shield className="h-5 w-5 text-blue-400" />
                      <span className="text-slate-300">Risk assessment dashboard</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Settings className="h-5 w-5 text-blue-400" />
                      <span className="text-slate-300">Granular control settings</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <button className="w-full flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium">
                    <Download className="h-5 w-5 mr-2" />
                    <span>Add to {selectedBrowser.name}</span>
                  </button>
                  
                  <button className="w-full flex items-center justify-center px-6 py-3 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg font-medium">
                    <span>Learn more about installation</span>
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NexusPage;