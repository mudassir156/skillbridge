// src/app/dashboard/applications/page.tsx
"use client";

import { Card } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { useAuth } from "@/src/hooks/useAuth";
import { apiClient } from "@/src/lib/api/client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function ApplicationsPage() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await apiClient.get("/applications/my_applications/");
        // Handle both array and object responses
        const data = Array.isArray(response.data) ? response.data : response.data.applications || [];
        setApplications(data);
      } catch (error) {
        console.error("Failed to fetch applications", error);
        setApplications([]);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  if (loading) {
    return <div className="text-center py-12">Loading applications...</div>;
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl font-bold text-gray-900">Applications</h2>
        <p className="text-gray-600 mt-2">Track your project applications and their status.</p>
      </motion.div>

      {applications.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-gray-600 text-lg">No applications yet</p>
          <p className="text-gray-500 mt-2">Browse projects and apply to find your next opportunity</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {applications.map((app: any, index) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hover>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900">{app.project?.title}</h3>
                    <p className="text-gray-600 text-sm mt-1">By {app.project?.owner?.firstName} {app.project?.owner?.lastName}</p>
                    <div className="flex items-center gap-4 mt-4">
                      <div>
                        <p className="text-xs text-gray-500">Proposed Rate</p>
                        <p className="text-sm font-semibold text-gray-900">${app.proposedRate}/hr</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Application Status</p>
                        <Badge
                          variant={
                            app.status === "ACCEPTED"
                              ? "success"
                              : app.status === "REJECTED"
                              ? "danger"
                              : app.status === "PENDING"
                              ? "warning"
                              : "gray"
                          }
                        >
                          {app.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
