import { JobsListResponse } from "@/types";

const API_URL = process.env.API_URL!;

export async function getJobs(): Promise<JobsListResponse> {
  try {
    const res = await fetch(`${API_URL}/jobs`);
    if (!res.ok) {
      return {
        jobs: [],
        total: 0,
        pagination: { page: 1, limit: 10, total: 0, totalPages: 1 },
      };
    }
    const data = await res.json();
    return data as JobsListResponse;
  } catch (e: unknown) {
    console.log(e);
    return {
      jobs: [],
      total: 0,
      pagination: { page: 1, limit: 10, total: 0, totalPages: 1 },
    };
  }
}
