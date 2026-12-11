import { getJobs } from "@/lib/api";
import HomeSearch from "./components/HomePage/HomeSearch";
import JobCard from "./components/jobs/JobCard";

export default async function Home() {
  const jobsData = await getJobs();

  console.log(jobsData);

  return (
    <>
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <h1 className="font-bold text-5xl max-w-2xl mt-8 text-center">
          Where serious engineers find their next craft
        </h1>
        <p className="text-[#52525B] max-w-xl mt-4 text-center">
          A curated board for product-minded developers, systems architects, and
          engineering-led teams. Transparent compensation on every role.
        </p>
        <div>
          <HomeSearch />
        </div>
      </div>
      <div className="max-w-6xl mx-auto mb-12">
        <p className="font-semibold my-6 text-xl">Latest Opportunities</p>
        <div className="grid grid-cols-3 gap-6">
          {jobsData.jobs.map((j) => (
            <JobCard key={j.id} job={j} />
          ))}
        </div>
      </div>
    </>
  );
}
