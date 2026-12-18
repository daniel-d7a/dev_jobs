import { JobCategory, JobType } from "@/types";

export const CATEGORIES: Record<JobCategory, string> = {
  frontend: "Frontend",
  backend: "Backend",
  fullstack: "Fullstack",
  mobile: "Mobile",
  devops: "DevOps",
  "ai-ml": "AI/ML",
};

export const JOB_TYPE_LABELS: Record<JobType, string> = {
  "full-time": "Full-time",
  "part-time": "Part-time",
  contract: "Contract",
  internship: "Internship",
};
