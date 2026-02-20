// src/app/dashboard/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";
import { useAuth } from "@/src/hooks/useAuth";
import { apiClient } from "@/src/lib/api/client";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [projects, setProjects] = useState([]);
  const [applications, setApplications] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth/login");
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        const [projectsRes, applicationsRes, messagesRes] = await Promise.all([
          apiClient.get("/projects/my_projects/"),
          apiClient.get("/applications/my_applications/"),
          apiClient.get("/messages/my_messages/"),
        ]);

        setProjects(projectsRes.data);
        setApplications(applicationsRes.data);
        setMessages(messagesRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [user, authLoading, router]);

  const stats = [
    { label: "Active Projects", value: projects.length.toString(), icon: "📊", color: "from-blue-50 to-indigo-50" },
    { label: "Applications", value: applications.length.toString(), icon: "📝", color: "from-green-50 to-emerald-50" },
    { label: "Messages", value: messages.length.toString(), icon: "💬", color: "from-purple-50 to-pink-50" },
    { label: "Hourly Rate", value: user?.hourly_rate ? `$${user.hourly_rate}` : "Not set", icon: "💰", color: "from-yellow-50 to-orange-50" },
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
      transition: { duration: 0.5 },
    },
  };

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full"></div>
      </div>
    );
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.first_name || user?.full_name || user?.username}! 👋
        </h2>
        <p className="text-gray-600 mt-2">
          Here's what's happening with your account today.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        {stats.map((stat, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Card className={`bg-gradient-to-br ${stat.color} p-6`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <span className="text-3xl">{stat.icon}</span>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Projects Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold text-gray-900">Your Projects</h3>
          <Button variant="primary" size="sm" onClick={() => router.push("/dashboard/projects")}>
            View All
          </Button>
        </div>

        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.slice(0, 4).map((project: any) => (
              <Card key={project._id || project.id} className="hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{project.title}</h4>
                    <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">
                      {project.status}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{project.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-indigo-600">${project.budget}</span>
                    <span className="text-xs text-gray-500">{project.duration || 'TBD'}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <p className="text-gray-600 mb-4">No projects yet</p>
            <Button variant="primary" onClick={() => router.push("/projects/new")}>
              Create Project
            </Button>
          </Card>
        )}
      </motion.div>

      {/* Recent Applications */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Recent Applications</h3>
        {applications.length > 0 ? (
          <div className="space-y-3">
            {applications.slice(0, 5).map((app: any) => (
              <Card key={app._id || app.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{app.project?.title || app.project_id}</p>
                    <p className="text-sm text-gray-600">Proposed: ${app.proposed_rate}</p>
                  </div>
                  <span className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                    {app.status}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <p className="text-gray-600">No applications yet</p>
          </Card>
        )}
      </motion.div>
    </div>
  );
}
