import React, { useState, useEffect } from "react";
import { 
  Home, 
  Shield, 
  HelpCircle, 
  Settings,
  ChevronDown,
  ChevronUp,
  LifeBuoy,
  BookOpen,
  DownloadCloud,
  Boxes,
  Mail, // Added Mail icon for Contact Us
  Menu, // For mobile menu toggle
  X // For closing mobile menu
} from "lucide-react";
import ProfileSection from "./ProfileSection";
import Image from 'next/image';
import { useRouter } from 'next/navigation';

function Sidebar({ onNavigate, user, setUserName, isMobileOpen, setIsMobileOpen }) {
  const [openHelp, setOpenHelp] = useState(false);
  const [openDownload, setOpenDownload] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();
  
  // Check if screen is mobile on mount and when window resizes
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Initial check
    checkIfMobile();
    
    // Add event listener for window resize
    window.addEventListener('resize', checkIfMobile);
    
    // Cleanup
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  const allMenuItems = [
    { icon: <Home size={20} />, label: "Intercept", path: "/dashboard" },
    { icon: <Shield size={20} />, label: "Deep Intercept", path: "/deep-intercept" },
    { 
      icon: <HelpCircle size={20} />, 
      label: "Help",
      subItems: [
        { icon: <LifeBuoy size={18} />, label: "Support", path: "/support" },
        { icon: <BookOpen size={18} />, label: "Knowledge Base", path: "/knowledge-base" },
      ]
    },
    { 
      icon: <DownloadCloud size={20} />, 
      label: "Download",
      subItems: [
        { icon: <Shield size={20} />, label: "Nexus", path: "/Nexus" },
      ]
    },
    { icon: <Settings size={20} />, label: "Settings", path: "/settings" },
    { icon: <Mail size={20} />, label: "Contact Us", path: "/contact-us" }, // New Contact Us option
  ];

   // Filter menu items based on user role
   const menuItems = user?.role === "standard" 
   ? allMenuItems.filter(item => 
       item.label === "Intercept" || 
       item.label === "Contact Us" // Include Contact Us for standard users
     )
   : allMenuItems;

  const toggleMenu = (menu) => {
    if (menu === 'help') setOpenHelp(!openHelp);
    if (menu === 'download') setOpenDownload(!openDownload);
  };
  
  const handleNavigation = (path) => {
    onNavigate(path);
    // Close mobile sidebar after navigation on mobile
    if (isMobile) {
      setIsMobileOpen(false);
    }
  };

  return (
    <nav className={`flex flex-col bg-gray-900 w-[250px] md:w-[250px] min-h-screen fixed h-full overflow-y-auto z-30 transition-all duration-300 ease-in-out ${isMobile ? (isMobileOpen ? 'left-0' : '-left-[250px]') : 'left-0'}`}>
      <div className="flex items-center px-5 py-0 h-16 border-solid border-b-[0.8px] border-b-slate-800">
        <div className="relative h-8 w-auto">
          <img
            src="https://bytemasks-bucket-repo.s3.us-east-1.amazonaws.com/BSH/assets/logo-nobg.png"
            alt="Logo"
            width={32} // set desired width
            height={32} 
            className="object-contain"
          />
        </div>
        <h1 className="ml-3 text-base font-semibold text-white">
          ByteMasks
        </h1>
      </div>
      <ul className="p-3">
        {menuItems.map((item, index) => (
          <li key={index}>
            {!item.subItems ? (
              <button 
                onClick={() => handleNavigation(item.path)}
                className="flex items-center p-3 mx-0 my-1 text-white rounded-md cursor-pointer w-full hover:bg-slate-800 transition-colors"
              >
                <span className="mr-3">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ) : (
              <div className="mb-1">
                <button 
                  onClick={() => toggleMenu(item.label.toLowerCase())}
                  className="flex items-center justify-between p-3 mx-0 my-1 text-white rounded-md cursor-pointer w-full hover:bg-slate-800 transition-colors"
                >
                  <div className="flex items-center">
                    <span className="mr-3">{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                  {item.label.toLowerCase() === 'help' ? 
                    (openHelp ? <ChevronUp size={18} /> : <ChevronDown size={18} />) :
                    (openDownload ? <ChevronUp size={18} /> : <ChevronDown size={18} />)
                  }
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    (item.label.toLowerCase() === 'help' && openHelp) || 
                    (item.label.toLowerCase() === 'download' && openDownload)
                      ? 'max-h-40' : 'max-h-0'
                  }`}
                >
                  <ul className="pl-8 pt-1">
                    {item.subItems.map((subItem, subIndex) => (
                      <li key={subIndex}>
                        <button 
                          onClick={() => handleNavigation(subItem.path)}
                          className="flex items-center p-2.5 text-sm text-gray-300 rounded-md cursor-pointer w-full hover:bg-slate-800 transition-colors"
                        >
                          <span className="mr-3">{subItem.icon}</span>
                          <span>{subItem.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </li>
        ))}
        {/* Add the ProfileSection component here */}
        <ProfileSection onNavigate={onNavigate} setUserName={setUserName}/>
      </ul>
    </nav>
  );
}

export default Sidebar;