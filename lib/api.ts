import { JobsListResponse, SingleJobResponse } from "@/types";

const API_URL = process.env.API_URL!;

export async function getJobs(qs?: string): Promise<JobsListResponse> {
  try {
    const url = qs ? `${API_URL}/jobs?${qs}` : `${API_URL}/jobs`;
    const res = await fetch(url);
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

export async function getJobById(id: string): Promise<SingleJobResponse> {
  try {
    const url = `${API_URL}/jobs/${id}`;
    const res = await fetch(url);
    if (!res.ok) {
      return { job: {} } as SingleJobResponse;
    }
    const data = await res.json();
    return data as SingleJobResponse;
  } catch (e: unknown) {
    console.log(e);
    return { job: {} } as SingleJobResponse;
  }
}
