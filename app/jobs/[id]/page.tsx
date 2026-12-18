import Button from "@/app/components/UI/Button";
import { getJobById } from "@/lib/api";
import { formatSalary, getInitials } from "@/lib/format";
import { formatDistance } from "date-fns";
import {
  ArrowUpRight,
  Award,
  Bookmark,
  Calendar,
  Clock,
  MapPin,
} from "lucide-react";

export default async function SingleJobPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const jobData = await getJobById(id);

  console.log(new Date(jobData.job.createdAt));

  return (
    <div className="grid grid-cols-10 my-10 max-w-6xl mx-auto">
      <div className="col-span-6 mx-2">
        <div>
          <div className="flex items-center gap-2">
            <div className="size-16 text-xl bg-[#F4F4F5] grid place-content-center rounded-md border border-[#E4E4E7]">
              {getInitials(jobData.job.company.name)}
            </div>
            <div>
              <p className="text-[#52525B]">{jobData.job.company.name}</p>
              <p className="font-semibold text-3xl">{jobData.job.title}</p>
            </div>
          </div>
          <div className="mt-4 flex gap-3 items-center">
            <div className="flex gap-2 items-center">
              <MapPin size={16} color="#52525B" />
              <div className="text-[#52525B]">{jobData.job.location}</div>
            </div>
            <div className="flex gap-2 items-center">
              <Clock size={16} color="#52525B" />
              <div className="text-[#52525B]">{jobData.job.jobType}</div>
            </div>
            <div className="flex gap-2 items-center">
              <Award size={20} color="#52525B" />
              <div className="text-[#52525B]">
                {jobData.job.experienceLevel} level
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <Calendar size={20} color="#52525B" />
              <div className="text-[#52525B]">
                Posted {formatDistance(new Date(), jobData.job.createdAt)} ago
              </div>
            </div>

            {jobData.job.isRemote ? (
              <div className="bg-[#F0FDF4] text-[#005320] font-semibold px-2 py-0.5 rounded-full">
                Remote
              </div>
            ) : null}
          </div>
        </div>
        <div className=" border my-4 border-[#E4E4E7] " />
        <div>
          <h2 className="my-8 text-2xl font-semibold">About the Role</h2>
          <p className="text-[#52525B] leading-7">{jobData.job.description}</p>
          <h2 className="my-8 text-2xl font-semibold">Requirements</h2>
          <div className="ms-4">
            {jobData.job.requirements.map((r) => (
              <p className="text-[#52525B] my-2" key={r}>
                {r}
              </p>
            ))}
          </div>
          <h2 className="my-8 text-2xl font-semibold">Tech Stack</h2>
          <div className="flex flex-wrap gap-1 mt-2 font-mono">
            {jobData.job.tags.map((t) => (
              <span className="bg-[#F4F4F5] py-0.5 px-2 rounded-lg" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="col-span-4">
        <div className="bg-white border border-[#E4E4E7] px-6 py-7 rounded-lg">
          <p className="text-sm text-[#52525B]">Annual Compensation</p>
          <p className="text-xl font-mono my-2 font-bold">
            {formatSalary(jobData.job)}
          </p>
          <p className="text-sm text-[#52525B]">
            Plus equity and full health benefits
          </p>
          <Button
            className="bg-blue-600 w-full py-3 my-2"
            Icon={<ArrowUpRight />}
            IconPosition="end"
            href={jobData.job.applyUrl}
          >
            Apply Now
          </Button>
          <Button
            className="w-full py-3 my-2"
            type="Outline"
            Icon={<Bookmark />}
          >
            Save Job
          </Button>
        </div>
      </div>
    </div>
  );
}
