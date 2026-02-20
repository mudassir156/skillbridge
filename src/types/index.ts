// src/types/index.ts
export type UserRole = "FREELANCER" | "CLIENT" | "ADMIN";
export type ProjectStatus = "OPEN" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
export type ApplicationStatus = "PENDING" | "ACCEPTED" | "REJECTED" | "WITHDRAWN";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  bio?: string;
  hourlyRate?: number;
  role: UserRole;
  skills: string[];
  experience?: string;
  portfolio?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  budget: number;
  duration: string;
  status: ProjectStatus;
  skillsRequired: string[];
  ownerId: string;
  owner?: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface Application {
  id: string;
  coverLetter: string;
  proposedRate: number;
  estimatedTime: string;
  status: ApplicationStatus;
  projectId: string;
  project?: Project;
  applicantId: string;
  applicant?: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  content: string;
  senderId: string;
  sender?: User;
  recipientId: string;
  recipient?: User;
  projectId: string;
  createdAt: Date;
}

export interface AuthToken {
  token: string;
  user: User;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
