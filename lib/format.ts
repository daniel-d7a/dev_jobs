import { Job } from "@/types";

export function getInitials(text: string): string {
  const cleanData = text.trim().split(" ").filter(Boolean);
  if (!cleanData.length) {
    return "XY";
  } else if (cleanData.length === 1) {
    cleanData[0].slice(0, 2).toUpperCase();
  }
  const firstWord = cleanData[0];
  const secondWord = cleanData[1];
  return `${firstWord?.[0] ?? ""}${secondWord?.[0] ?? ""}`.toUpperCase();
}

export function limitText(text: string, limit: number = 30) {
  return text.length > limit ? text.slice(0, limit) + "..." : text;
}

export function formatSalary(job: Job): string {
  const min = job.salaryMin;
  const max = job.salaryMax;

  const formatter = new Intl.NumberFormat("en-US", {
    currency: job.currency.toUpperCase(),
    style: "currency",
    notation: "compact",
    compactDisplay: "short",
  });

  if (min && max) {
    return `${formatter.format(min)}-${formatter.format(max)}`;
  } else if (min) {
    return `starting ${formatter.format(min)}`;
  } else if (max) {
    return `up to ${formatter.format(max)}`;
  }

  return "Competitive";
}
