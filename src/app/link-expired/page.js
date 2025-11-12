'use client'
import { motion } from "framer-motion";
import Link from 'next/link'
import Image from 'next/image';

export default function LinkExpiredPage() {
  return (
    <div className="relative w-full min-h-screen flex items-center justify-center bg-slate-900 p-4 overflow-hidden">
      {/* grid background */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIj48cGF0aCBkPSJNMCAwaDQwdjQwSDB6IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTIwIDIwTDAgNDBNMjAgMjBMNDAgME0yMCAyMEwwIDBNMjAgMjBMNDAgNDBNMjAgMjBMMCAyME0yMCAyMEw0MCAyMCIgc3Ryb2tlPSIjM2I0MjVjIiBzdHJva2Utd2lkdGg9IjAuNSIvPjwvc3ZnPg==')]">
        </div>
      </div>

      {/* Main container*/}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-sm"
      >
        {/*card */}
        <div className="relative overflow-hidden rounded-xl backdrop-blur-lg bg-slate-800/50 border border-slate-700/50 shadow-xl">
          <motion.div
            className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />

          <div className="p-6">
            <div className="text-center mb-4">
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="mb-3"
              >
                <div className="relative flex items-center justify-center w-12 h-12 mx-auto rounded-xl bg-gray-700/80 border border-gray-600/50">
                  <Image
                    src="https://bytemasks-bucket-repo.s3.us-east-1.amazonaws.com/BSH/assets/logo-nobg.png"
                    alt="Company Logo"
                    width={24}  // matches your h-6 (6 * 4 = 24px)
                    height={24} // matches your w-6 (6 * 4 = 24px)
                    className="object-contain"
                  />
                </div>
              </motion.div>

              <motion.h1
                initial={{ y: 5, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl font-bold text-slate-200 mb-1" 
              >
                Link Expired
              </motion.h1>

              <motion.p
                initial={{ y: 5, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-slate-400 text-sm mb-4"
              >
                This verification link has expired or is no longer valid.
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Link
                  href="/login"
                  className="w-full inline-flex items-center justify-center px-4 py-2 bg-slate-700/50 hover:bg-slate-700/70 text-white rounded-lg text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/50 border border-slate-600/50"
                >
                  Back to Sign up
                </Link>
              </motion.div>
            </div>
          </div>
        </div>

        {/*footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-4 text-center text-xs text-slate-500"
        >
          © {new Date().getFullYear()} Bytemasks, Inc. All rights reserved.
        </motion.div>
      </motion.div>
    </div>
  );
}