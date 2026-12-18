export type JobType = "full-time" | "part-time" | "contract" | "internship";
export type JobCategory =
  | "frontend"
  | "backend"
  | "fullstack"
  | "mobile"
  | "devops"
  | "ai-ml";

export type JobExperienceLevel = "junior" | "mid" | "senior" | "lead";

export type Job = {
  id: number;
  userId: number;
  title: string;
  company: {
    name: string;
    logo: string;
    website: string;
  };
  location: string;
  isRemote: boolean;
  jobType: JobType;
  category: JobCategory;
  experienceLevel: JobExperienceLevel;
  salaryMin?: number;
  salaryMax?: number;
  currency: string;
  description: string;
  requirements: Array<string>;
  tags: Array<string>;
  applyUrl: string;
  createdAt: string;
  updatedAt: string;
};

export type JobsListResponse = {
  jobs: Job[];
  total: number;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type SingleJobResponse = {
  job: Job;
};
