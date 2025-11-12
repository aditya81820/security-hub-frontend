import React from "react";
import { 
  Boxes,
  Search,
  Skull,
  Activity,
  ArrowRight 
} from "lucide-react";

function DeepIntercept({ title, status, description }) {
  // Map titles to corresponding icons
  const getIcon = () => {
    switch(title) {
      case "Tunnel": return <Boxes className="w-6 h-6" />;
      case "Scan": return <Search className="w-6 h-6" />;
      case "Red Team": return <Skull className="w-6 h-6" />;
      case "Risk Posture": return <Activity className="w-6 h-6" />;
      default: return <Boxes className="w-6 h-6" />;
    }
  };

  // Get button text based on title
  const getButtonText = () => {
    switch(title) {
      case "Tunnel": return "Go to Tunnel";
      case "Scan": return "Go to Scan";
      case "Red Team": return "Go to Red Team";
      case "Risk Posture": return "Go to Posture";
      default: return "View Dashboard";
    }
  };

  const handleViewDashboard = () => {
    if (title === "Tunnel") {
      window.open("YOUR_TUNNEL_URL", "_blank");
    }
    if (title === "Scan") {
      window.open("YOUR_SCAN_URL", "_blank");
    }
    if (title === "Red Team") {
      window.open("YOUR_REDTEAM_URL", "_blank");
    }
    if (title === "Risk Posture") {
      window.open("YOUR_RISK_POSTURE_URL", "_blank");
    }
  };

  return (
    <div className="w-full min-h-[280px] p-6 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <div className="flex flex-col items-start text-left flex-grow">
        <div className="p-3 mb-4 rounded-lg bg-slate-700/50 text-blue-400">
          {getIcon()}
        </div>
        <h2 className="text-xl font-bold text-white mb-1">
          {title}
        </h2>
        <span className={`text-xs font-medium px-2 py-1 rounded-full mb-3 ${
          status === "Enabled" || status === "Monitoring" 
            ? "bg-emerald-900/50 text-emerald-400" 
            : status === "Ready" || status === "Standby"
            ? "bg-emerald-900/50 text-emerald-400" 
            : "bg-blue-900/50 text-blue-400"
        }`}>
          {status}
        </span>
        <p className="text-sm text-slate-400 line-clamp-3 mb-4 flex-grow">
          {description}
        </p>
      </div>
      <button 
        onClick={handleViewDashboard}
        className="flex gap-2 items-center px-4 py-2 text-sm font-medium text-blue-400 bg-blue-900/20 rounded-lg cursor-pointer hover:bg-blue-900/30 transition-colors group mt-auto"
      >
        <span>{getButtonText()}</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
}

export default DeepIntercept;