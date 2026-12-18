import { getJobs } from "@/lib/api";
import JobCard from "../components/jobs/JobCard";
import JobsFilters from "../components/jobs/JobsFilters";
import Pagination from "../components/UI/Pagination";

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ q: string; category: string; jobType: string }>;
}) {
  const search = await searchParams;

  const qs = new URLSearchParams(search).toString();

  const jobsData = await getJobs(qs);


  return (
    <>
      <div className="max-w-6xl mx-auto">
        <JobsFilters />
        <h2 className="text-2xl mb-4 font-semibold">
          Showing {jobsData?.total ?? 0} developer roles{" "}
        </h2>
        <div className="grid grid-cols-3 gap-6 mb-10">
          {jobsData.jobs.map((j) => (
            <JobCard key={j.id} job={j} />
          ))}
        </div>
        <div className="grid place-content-center mb-10">
          <Pagination
            url="/jobs"
            currentPage={jobsData.pagination.page}
            totalPages={jobsData.pagination.totalPages}
          />
        </div>
      </div>
    </>
  );
}
