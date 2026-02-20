// src/app/page.tsx
"use client";

import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { motion } from "framer-motion";
import Link from "next/link";

const features = [
  {
    icon: "🚀",
    title: "Find Skilled Talent",
    description: "Connect with experienced freelancers across various specialties.",
  },
  {
    icon: "📋",
    title: "Post Projects",
    description: "Easily create and manage projects with detailed requirements.",
  },
  {
    icon: "💬",
    title: "Direct Communication",
    description: "Message applicants and freelancers directly within the platform.",
  },
  {
    icon: "✅",
    title: "Secure Transactions",
    description: "Reliable payment processing and contract management.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-b border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
              SB
            </div>
            <h1 className="text-xl font-bold text-gray-900">SkillBridge</h1>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/projects" className="text-gray-600 hover:text-gray-900">
              Projects
            </Link>
            <Link href="/auth/login">
              <Button variant="outline" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button variant="primary" size="sm">
                Sign Up
              </Button>
            </Link>
          </nav>
        </div>
      </motion.header>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
              Find Skilled People. Build Real Projects.
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Connect with top talent and manage projects efficiently. Whether you're a freelancer or a project owner, SkillBridge connects you with the right opportunities.
            </p>
            <div className="flex gap-4">
              <Link href="/auth/register">
                <Button variant="primary" size="lg">
                  Get Started
                </Button>
              </Link>
              <Link href="/projects">
                <Button variant="outline" size="lg">
                  Browse Projects
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl h-96 flex items-center justify-center"
          >
            <div className="text-center">
              <span className="text-8xl">🚀</span>
              <p className="text-gray-600 mt-4">Illustration</p>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-indigo-50 py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-indigo-600">12k+</p>
              <p className="text-gray-600 mt-2">Freelancers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-indigo-600">8.5k+</p>
              <p className="text-gray-600 mt-2">Projects Posted</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-indigo-600">4.9</p>
              <p className="text-gray-600 mt-2">Average Rating</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h3 className="text-4xl font-bold text-gray-900">Our Key Features</h3>
          <p className="text-xl text-gray-600 mt-4">
            Everything you need to succeed in freelancing
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h4>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-indigo-600 text-white py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-bold mb-4">Ready to get started?</h3>
          <p className="text-lg opacity-90 mb-8">
            Join thousands of freelancers and project owners on SkillBridge
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/auth/register">
              <Button variant="secondary" size="lg">
                Create Account
              </Button>
            </Link>
            <Link href="/projects">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-indigo-700">
                Browse Projects
              </Button>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">© 2024 SkillBridge. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
