import { formatSalary, getInitials, limitText } from "@/lib/format";
import { Job } from "@/types";
import { MapPin } from "lucide-react";
import Link from "next/link";

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  const initials = getInitials(job.company.name);
  return (
    <div className="p-6 bg-white border border-[#E4E4E7] rounded-lg">
      <div>
        <div className="flex items-center gap-2">
          <div className="size-10 text-lg bg-[#F4F4F5] grid place-content-center rounded-md border border-[#E4E4E7]">
            {initials}
          </div>
          <div>
            <Link
              href={`/jobs/${job.id}`}
              className="hover:underline font-semibold"
            >
              {limitText(job.title)}
            </Link>
            <p className="text-[#52525B]">{job.company.name}</p>
          </div>
        </div>
        <div className="mt-4 flex gap-1 items-center">
          <div>
            <MapPin size={16} color="#52525B" />
          </div>
          <div className="text-[#52525B]">{job.location}</div>
          {job.isRemote ? (
            <div className="bg-[#F0FDF4] text-[#005320] font-semibold px-2 py-0.5 rounded-full">
              Remote
            </div>
          ) : null}
        </div>
      </div>
      <div className="border my-4 border-[#E4E4E7] " />
      <div className="font-mono">{formatSalary(job)}</div>
      <div className="flex flex-wrap gap-1 mt-2 font-mono">
        {job.tags.map((t) => (
          <span
            className="bg-[#F4F4F5] py-0.5 px-2 text-[12px] rounded-lg"
            key={t}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
