// src/hooks/useProject.ts
"use client";

import { useState } from "react";
import { Project } from "@/src/types";
import { apiClient } from "@/src/lib/api/client";

export const useProject = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getProjects = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.get("/projects", { params: filters });
      return response.data;
    } catch (err: any) {
      const message = err.response?.data?.error || "Failed to fetch projects";
      setError(message);
      return { projects: [] };
    } finally {
      setLoading(false);
    }
  };

  const getProject = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.get(`/projects/${id}`);
      return response.data;
    } catch (err: any) {
      const message = err.response?.data?.error || "Failed to fetch project";
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const createProject = async (data: any) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.post("/projects", data);
      return response.data;
    } catch (err: any) {
      const message = err.response?.data?.error || "Failed to create project";
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  const updateProject = async (id: string, data: any) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.put(`/projects/${id}`, data);
      return response.data;
    } catch (err: any) {
      const message = err.response?.data?.error || "Failed to update project";
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  const deleteProject = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await apiClient.delete(`/projects/${id}`);
      return { success: true };
    } catch (err: any) {
      const message = err.response?.data?.error || "Failed to delete project";
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, getProjects, getProject, createProject, updateProject, deleteProject };
};
