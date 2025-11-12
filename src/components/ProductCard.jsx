import React from "react";
import { 
  Shield, 
  Monitor, 
  Settings, 
  UserSquare,
  Boxes,
  FlaskConical,
  ArrowRight
} from "lucide-react";
import { monitorFrontend, safeFrontend } from "../../utils/constants";

function ProductCard({ title, status, description, onNexusClick }) {
  // Map titles to corresponding icons
  const getIcon = () => {
    switch(title) {
      case "AI Playground": return <Shield className="w-6 h-6" />;
      case "Monitor": return <Monitor className="w-6 h-6" />;
      case "Nexus": return <Boxes className="w-6 h-6" />;
      case "Lab": return <FlaskConical className="w-6 h-6" />;
      default: return <Shield className="w-6 h-6" />;
    }
  };

  // Get button text based on title
  const getButtonText = () => {
    switch(title) {
      case "AI Playground": return "View AI Playground";
      case "Monitor": return "View Monitor";
      case "Nexus": return "Download Nexus";
      case "Lab": return "Explore Lab";
      default: return "View Dashboard";
    }
  };

  const handleViewDashboard = () => {
    if (title === "AI Playground") {
      window.open(`${safeFrontend}/`, "_blank");
    }
    if (title === "Monitor") {
      window.open(`${monitorFrontend}/admin`, "_blank");
    }
    if (title === "Nexus") {
      onNexusClick();
    }
    if (title === "Lab") {
      // Add your Lab click handler here
      console.log("Lab clicked");
    }
  };

  return (
    <div className="w-full min-h-[280px] p-5 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <div className="flex justify-between items-start w-full mb-4">
        <div className="p-3 rounded-lg bg-slate-700/50 text-blue-400">
          {getIcon()}
        </div>
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
          status === "Enabled" || status === "Active" 
            ? "bg-emerald-900/50 text-emerald-400" 
            : "bg-blue-900/50 text-blue-400"
        }`}>
          {status}
        </span>
      </div>
      
      <div className="flex flex-col items-start text-left flex-grow">
        <h2 className="text-2xl font-bold text-white mb-2">
          {title}
        </h2>
        <p className="text-sm text-slate-400 line-clamp-3 mb-4 flex-grow">
          {description}
        </p>
      </div>
      
      <button 
        onClick={handleViewDashboard}
        className="flex gap-2 items-center px-4 py-2.5 text-sm font-medium text-blue-400 bg-blue-900/20 rounded-lg cursor-pointer hover:bg-blue-900/30 transition-colors group mt-auto"
      >
        <span>{getButtonText()}</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
}

export default ProductCard;