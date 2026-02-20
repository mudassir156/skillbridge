// src/app/projects/[id]/page.tsx
"use client";

import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { Input } from "@/src/components/ui/Input";
import { Textarea } from "@/src/components/ui/Textarea";
import { Modal } from "@/src/components/ui/Modal";
import { useProject } from "@/src/hooks/useProject";
import { useAuth } from "@/src/hooks/useAuth";
import { apiClient } from "@/src/lib/api/client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
  const { getProject, loading } = useProject();
  const { user } = useAuth();
  const [project, setProject] = useState<any>(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applyData, setApplyData] = useState({
    coverLetter: "",
    proposedRate: "",
    estimatedTime: "",
  });
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    const fetchProject = async () => {
      const data = await getProject(params.id);
      setProject(data?.project);
    };
    fetchProject();
  }, [params.id]);

  const handleApplyChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setApplyData({
      ...applyData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmitApplication = async () => {
    if (!user) {
      // Redirect to login
      window.location.href = "/auth/login";
      return;
    }

    setApplying(true);
    try {
      await apiClient.post("/applications", {
        ...applyData,
        projectId: params.id,
      });
      setShowApplyModal(false);
      setApplyData({
        coverLetter: "",
        proposedRate: "",
        estimatedTime: "",
      });
      // Show success message
      alert("Application submitted successfully!");
    } catch (error: any) {
      alert(error.response?.data?.error || "Failed to submit application");
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin text-3xl mb-4">⚙️</div>
          <p className="text-gray-600">Loading project details...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="text-center">
          <p className="text-gray-600 text-lg">Project not found</p>
          <Link href="/projects" className="mt-4 inline-block">
            <Button variant="primary">Back to Projects</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const isOwner = user?.id === project.ownerId;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white border-b border-gray-200 sticky top-0 z-40"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/projects" className="text-gray-600 hover:text-gray-900 font-medium">
            ← Back to Projects
          </Link>
        </div>
      </motion.header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Project Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            <Card className="mb-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{project.title}</h1>
                  <p className="text-gray-600 mt-2">Posted by {project.owner?.firstName} {project.owner?.lastName}</p>
                </div>
                <Badge variant={project.status === "OPEN" ? "success" : "warning"}>
                  {project.status}
                </Badge>
              </div>

              <div className="prose prose-sm max-w-none">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Project Description</h3>
                <p className="text-gray-600 whitespace-pre-wrap">{project.description}</p>
              </div>
            </Card>

            <Card className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Project Details</h3>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-sm text-gray-600">Budget</p>
                  <p className="text-2xl font-bold text-indigo-600">${project.budget.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Duration</p>
                  <p className="text-2xl font-bold text-indigo-600">{project.duration}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-3">Required Skills</p>
                <div className="flex flex-wrap gap-2">
                  {project.skillsRequired?.map((skill: string) => (
                    <Badge key={skill} variant="primary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>

            {project.applications?.length > 0 && (
              <Card>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Applicants</h3>

                <div className="space-y-3">
                  {project.applications.map((app: any) => (
                    <motion.div
                      key={app.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-4 border border-gray-200 rounded-lg"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">
                            {app.applicant?.firstName} {app.applicant?.lastName}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">${app.proposedRate}/hr</p>
                          <p className="text-xs text-gray-500 mt-1">{app.estimatedTime}</p>
                        </div>
                        <Badge
                          variant={
                            app.status === "ACCEPTED"
                              ? "success"
                              : app.status === "REJECTED"
                              ? "danger"
                              : "warning"
                          }
                        >
                          {app.status}
                        </Badge>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="sticky top-24">
              <div className="mb-6">
                <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-2xl mb-3">
                  {project.owner?.firstName[0]}{project.owner?.lastName[0]}
                </div>
                <h4 className="font-bold text-gray-900">{project.owner?.firstName} {project.owner?.lastName}</h4>
                <p className="text-sm text-gray-600 mt-1">{project.owner?.bio || "No bio"}</p>
              </div>

              <div className="mb-6 pb-6 border-b border-gray-200">
                <div className="flex gap-4">
                  <div>
                    <p className="text-xs text-gray-600">Projects</p>
                    <p className="text-lg font-bold text-gray-900">12</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Rating</p>
                    <p className="text-lg font-bold text-gray-900">4.8 ⭐</p>
                  </div>
                </div>
              </div>

              {isOwner ? (
                <div className="space-y-2">
                  <Button variant="outline" size="md" className="w-full">
                    Edit Project
                  </Button>
                  <Button variant="danger" size="md" className="w-full">
                    Delete Project
                  </Button>
                </div>
              ) : (
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => setShowApplyModal(true)}
                >
                  Apply Now
                </Button>
              )}
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Application Modal */}
      <Modal
        isOpen={showApplyModal}
        onClose={() => setShowApplyModal(false)}
        title="Submit Your Application"
      >
        <div className="space-y-4">
          <Textarea
            label="Cover Letter"
            name="coverLetter"
            placeholder="Tell the project owner why you're a great fit..."
            value={applyData.coverLetter}
            onChange={handleApplyChange}
            className="h-24"
          />

          <Input
            label="Proposed Rate"
            type="number"
            placeholder="50"
            name="proposedRate"
            value={applyData.proposedRate}
            onChange={handleApplyChange}
          />

          <Input
            label="Estimated Time"
            placeholder="e.g., 2 weeks"
            name="estimatedTime"
            value={applyData.estimatedTime}
            onChange={handleApplyChange}
          />

          <div className="flex gap-3">
            <Button
              variant="primary"
              className="flex-1"
              loading={applying}
              onClick={handleSubmitApplication}
            >
              Submit Application
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setShowApplyModal(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
