// src/app/dashboard/projects/page.tsx
"use client";
 
import { Card } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";
import { Badge } from "@/src/components/ui/Badge";
import { useAuth } from "@/src/hooks/useAuth";
import { apiClient } from "@/src/lib/api/client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ProjectsPage() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await apiClient.get("/projects/my_projects/");
        const data = Array.isArray(response.data) ? response.data : response.data.projects || [];
        setProjects(data);
      } catch (error) {
        console.error("Failed to fetch projects", error);
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading) {
    return <div className="text-center py-12">Loading projects...</div>;
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h2 className="text-3xl font-bold text-gray-900">My Projects</h2>
          <p className="text-gray-600 mt-2">Manage your projects and track applications.</p>
        </div>
        <Link href="/projects/new">
          <Button variant="primary" size="lg">
            + New Project
          </Button>
        </Link>
      </motion.div>

      {projects.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-gray-600 text-lg">No projects yet</p>
          <p className="text-gray-500 mt-2">Start by creating your first project</p>
          <Link href="/projects/new" className="mt-4 inline-block">
            <Button variant="primary">Create Project</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-4">
          {projects.map((project: any, index) => (
            <motion.div
              key={project._id || project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hover>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900">{project.title}</h3>
                    <p className="text-gray-600 text-sm mt-1 line-clamp-2">{project.description}</p>
                    <div className="flex items-center gap-4 mt-4">
                      <div>
                        <p className="text-xs text-gray-500">Budget</p>
                        <p className="text-sm font-semibold text-gray-900">${project.budget?.toLocaleString() || project.budget}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Status</p>
                        <Badge variant={project.status === "open" || project.status === "OPEN" ? "success" : "warning"}>
                          {project.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <Link href={`/projects/${project._id || project.id}`}>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
