import React, { useState } from "react";
import { 
  User,
  Edit,
  Key,
  LogOut,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import ResetPasswordForm from "./ResetPasswordForm";
import EditProfileForm from "./EditProfileForm";
import { useModal } from "./ModalContext";

const ProfileSection = ({ onNavigate ,setUserName}) => {
  const [openProfile, setOpenProfile] = useState(false);
  const { showModal, hideModal } = useModal();

  const profileItems = [
    { 
      icon: <Edit size={18} />, 
      label: "Edit Profile", 
      action: () => showModal(<EditProfileForm onClose={hideModal} setUserName={setUserName} />), 
    },
    { 
      icon: <Key size={18} />, 
      label: "Reset Password",  
      action: () => showModal(<ResetPasswordForm onClose={hideModal} />), 
    },
  ];

  const handleItemClick = (item) => {
    if (item.action) {
      item.action();
    } else if (item.path) {
      onNavigate(item.path);
    }
  };

  return (
    <div className="mb-1">
      <button 
        onClick={() => setOpenProfile(!openProfile)}
        className="flex items-center justify-between p-3 mx-0 my-1 text-white rounded-md cursor-pointer w-full hover:bg-slate-800 transition-colors"
      >
        <div className="flex items-center">
          <span className="mr-3"><User size={20} /></span>
          <span>Profile</span>
        </div>
        {openProfile ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
      
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          openProfile ? 'max-h-40' : 'max-h-0'
        }`}
      >
        <ul className="pl-8 pt-1">
          {profileItems.map((item, index) => (
            <li key={index}>
              <button 
                onClick={() => handleItemClick(item)}
                className="flex items-center p-2.5 text-sm text-gray-300 rounded-md cursor-pointer w-full hover:bg-slate-800 transition-colors"
              >
                <span className="mr-3">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* {showResetPassword && (
        <ResetPasswordForm onClose={() => setShowResetPassword(false)} />
      )}

      {showEditProfile && (
        <EditProfileForm onClose={() => setShowEditProfile(false)} setUserName={setUserName}/>
      )} */}
    </div>
  );
};

export default ProfileSection;