// src/components/layout/Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/src/hooks/useAuth";
import { useState } from "react";

const menuItems = [
  { href: "/dashboard", label: "Overview", icon: "📊" },
  { href: "/dashboard/projects", label: "My Projects", icon: "📁" },
  { href: "/dashboard/applications", label: "Applications", icon: "📝" },
  { href: "/dashboard/messages", label: "Messages", icon: "💬" },
  { href: "/dashboard/profile", label: "Profile Settings", icon: "⚙️" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3 },
  },
};

export const Sidebar = () => {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logout();
  };

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-64 bg-gradient-to-b from-white via-gray-50 to-white border-r border-gray-200 h-screen fixed left-0 top-0 overflow-y-auto shadow-sm"
    >
      {/* Logo Section */}
      <div className="p-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.3 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md hover-scale">
            SB
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-indigo-700 bg-clip-text text-transparent">
            SkillBridge
          </h1>
        </motion.div>

        {/* Navigation Menu */}
        <motion.nav
          className="space-y-2"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {menuItems.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <motion.div key={item.href} variants={itemVariants}>
                <Link href={item.href}>
                  <motion.div
                    whileHover={{ x: 6 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-indigo-100 text-indigo-600 shadow-sm border border-indigo-200"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-sm">{item.label}</span>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </motion.nav>
      </div>

      {/* Footer Section */}
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200 bg-gradient-to-t from-white to-gray-50">
        {/* User Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.3 }}
          className="mb-4 pb-4 border-b border-gray-200"
        >
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Logged In As
          </p>
          <p className="text-sm font-medium text-gray-900 truncate">{user?.firstName} {user?.lastName}</p>
          <p className="text-xs text-gray-500 truncate">{user?.email}</p>
          {user?.role && (
            <div className="mt-2">
              <span className="inline-block badge badge-primary text-xs">
                {user.role}
              </span>
            </div>
          )}
        </motion.div>

        {/* Logout Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="w-full px-4 py-2.5 bg-gradient-to-r from-red-50 to-red-100 text-red-600 rounded-lg text-sm font-semibold hover:from-red-100 hover:to-red-200 active:scale-95 transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoggingOut ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full"
              />
              <span>Logging out...</span>
            </>
          ) : (
            <>
              <span>🚪</span>
              <span>Logout</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};
