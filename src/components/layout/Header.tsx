// src/components/layout/Header.tsx
"use client";

import { useAuth } from "@/src/hooks/useAuth";
import { getInitials } from "@/src/lib/utils/helpers";
import { motion } from "framer-motion";

export const Header = () => {
  const { user } = useAuth();

  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  const firstName = user?.user?.first_name || "User";
  const lastName = user?.user?.last_name || "";
  const role = user?.role || "Guest";

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-gradient-to-r from-white via-gray-50 to-white border-b border-gray-200 shadow-sm"
    >
      <div className="flex items-center justify-between h-20 px-8">
        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.3 }}
          className="flex-1"
        >
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-indigo-700 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Welcome back, {firstName}! 👋
          </p>
        </motion.div>

        {/* Right Section - User Info */}
        {user && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.3 }}
            className="flex items-center gap-4"
          >
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">
                {firstName} {lastName}
              </p>
              <p className="text-xs text-gray-500">
                {role}
              </p>
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-700 text-white flex items-center justify-center text-sm font-bold shadow-md hover:shadow-lg transition-shadow duration-200 cursor-pointer"
            >
              {getInitials(firstName, lastName)}
            </motion.div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

