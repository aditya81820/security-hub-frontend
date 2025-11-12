import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

const TermsPolicy = ({ 
  showTermsPopup, 
  setShowTermsPopup, 
  termsAccepted, 
  setTermsAccepted 
}) => {
  return (
    <AnimatePresence>
      {showTermsPopup && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          onClick={() => setShowTermsPopup(false)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="relative bg-slate-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-700/50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">Terms and Privacy Policy</h2>
                <button
                  onClick={() => setShowTermsPopup(false)}
                  className="text-slate-400 hover:text-white p-1 rounded-full"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="prose prose-invert max-w-none text-sm text-slate-300 mb-6">
                <h3 className="text-lg font-medium text-white mb-2">1. Terms of Service</h3>
                <p className="mb-4">
                  By accessing and using the ByteMasks platform, you accept and agree to be bound by the terms and provisions of this agreement. 
                  Your use of our services is at your sole risk. The service is provided on an "AS IS" and "AS AVAILABLE" basis.
                </p>
                
                <h3 className="text-lg font-medium text-white mb-2">2. Privacy Policy</h3>
                <p className="mb-4">
                  We collect personal information such as your name, email address, and company details to provide and improve our service. 
                  We will not share your information with third parties except as necessary to provide our services or as required by law.
                </p>
                
                <h3 className="text-lg font-medium text-white mb-2">3. Data Security</h3>
                <p className="mb-4">
                  We implement appropriate technical and organizational measures to maintain the safety of your personal data. 
                  However, no internet transmission or electronic storage is ever completely secure, and we cannot guarantee absolute security.
                </p>
                
                <h3 className="text-lg font-medium text-white mb-2">4. Account Responsibilities</h3>
                <p>
                  You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. 
                  You must notify us immediately of any unauthorized use of your account.
                </p>
              </div>

              <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-700/50">
                <button
                  onClick={() => {
                    setTermsAccepted(true);
                    setShowTermsPopup(false);
                  }}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-medium text-white transition-colors"
                >
                  Accept and Continue
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TermsPolicy;