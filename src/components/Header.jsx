'use client'
import React, { useEffect, useState } from "react";
import axios from 'axios'
import { useAuth } from '@/context/Authcontext'
import { getCookie } from 'cookies-next'
import { monitorBackend } from "../../utils/constants";
import { Menu } from "lucide-react";

function Header({ user, userName, setUserName, setIsMobileOpen, userEmail, setUserEmail }) {
  // const [userEmail, setUserEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { logout } = useAuth();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  useEffect(() => {
    const token = getCookie('access_token');
    const fetchUserInfo = async (userId) => {
      setLoading(true);
      try {
        const response = await axios.get(`${monitorBackend}/users/user-info/${userId}?account_id=${user.account_id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
          withCredentials: true,
        });
        setUserName(response.data?.user_name || "Unknown User");
        setUserEmail(response.data?.email || "Unknown Email");
      } catch (err) {
        console.log("User info API not integrated yet");
        setUserName("John Doe");
        setUserEmail("not found");
      } finally {
        setLoading(false);
      }
    };

    if (user?.user_id) fetchUserInfo(user.user_id);
  }, [user?.user_id]);

  return (
    <header className="flex justify-between items-center px-4 md:px-6 py-0 h-16 bg-gray-900">
      {isMobile && (
        <button 
          onClick={() => setIsMobileOpen(prev => !prev)} 
          className="mr-2 p-1.5 text-white hover:bg-slate-800 rounded-md transition-colors"
        >
          <Menu size={24} />
        </button>
      )}
      <div className="flex items-center gap-2">
        <span className="text-2xl animate-wave origin-[70%_70%]">👋</span>
        <span className="text-white font-medium text-sm md:text-base">
          Hello, {loading ? "Loading..." : userName}
        </span>
      </div>
      <div className="flex gap-2 md:gap-4 items-center">
        <span className="text-xs md:text-sm text-white hidden sm:inline">{userEmail || "user@email.com"}</span>
        <button onClick={logout} className="px-2 md:px-4 py-1.5 md:py-2 text-xs md:text-sm text-white bg-gray-700 rounded-md cursor-pointer hover:bg-gray-600 transition-colors">
          Log Out
        </button>
      </div>
    </header>
  );
}

export default Header;