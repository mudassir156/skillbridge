// src/constants/index.ts

export const SKILLS = [
  "React",
  "Vue.js",
  "Angular",
  "Node.js",
  "Python",
  "Django",
  "Flask",
  "Express.js",
  "FastAPI",
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "UI Design",
  "UX Design",
  "Graphic Design",
  "Web Design",
  "Mobile Development",
  "iOS Development",
  "Android Development",
  "DevOps",
  "Cloud Architecture",
  "AWS",
  "Google Cloud",
  "Azure",
  "Docker",
  "Kubernetes",
  "Machine Learning",
  "Data Science",
  "Content Writing",
  "Copywriting",
  "SEO",
  "Digital Marketing",
];

export const PROJECT_STATUSES = [
  { value: "OPEN", label: "Open" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
];

export const APPLICATION_STATUSES = [
  { value: "PENDING", label: "Pending" },
  { value: "ACCEPTED", label: "Accepted" },
  { value: "REJECTED", label: "Rejected" },
  { value: "WITHDRAWN", label: "Withdrawn" },
];

export const USER_ROLES = [
  { value: "FREELANCER", label: "Freelancer" },
  { value: "CLIENT", label: "Project Owner" },
  { value: "ADMIN", label: "Administrator" },
];

export const PAGINATION = {
  PROJECTS_PER_PAGE: 20,
  APPLICATIONS_PER_PAGE: 10,
  MESSAGES_PER_PAGE: 50,
};

export const VALIDATION_RULES = {
  PASSWORD_MIN_LENGTH: 6,
  PROJECT_TITLE_MIN: 5,
  PROJECT_DESCRIPTION_MIN: 20,
  COVER_LETTER_MIN: 20,
  BIO_MAX_LENGTH: 500,
};
