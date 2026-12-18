"use client";

import { CATEGORIES, JOB_TYPE_LABELS } from "@/lib/constants";
import { Globe, Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import Button from "../UI/Button";
import Select from "../UI/Select";

export default function JobsFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [q, setQ] = useState(searchParams.get("q"));

  const remoteFilter = searchParams.get("remote") === "true";

  const debouncedSearch = useDebouncedCallback((value?: string) => {
    setParam("q", value);
  }, 300);

  function setParam(name: string, value?: string | boolean) {
    const params = new URLSearchParams(searchParams.toString());

    params.delete("page");

    if (value) {
      params.set(name, String(value));
    } else {
      params.delete(name);
    }

    const paramValues = Object.entries(params);

    for (const [key, value] of paramValues) {
      if (value === "" || value == null) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }
    const qs = params.toString();
    if (qs) {
      router.push(`/jobs?${qs}`);
    } else {
      router.push(`/jobs`);
    }
  }

  function resetFilter() {
    setQ("");
    router.push(`/jobs`);
  }

  return (
    <div className="flex gap-4 items-center bg-white border border-[#E4E4E7] my-6 p-4 rounded-md">
      <div className="w-1/2 flex items-center justify-start px-3 py-2 bg-[#FAFAF9] border border-[#E4E4E7] rounded-sm">
        <Search color="#a6a6a6" className="me-3" />
        <input
          value={q ?? ""}
          onChange={(e) => {
            setQ(e.target.value);
            debouncedSearch(e.target.value);
          }}
          className="py-1 px-2 border-0 outline-0 w-full"
          placeholder="Search roles, stacks, or companies..."
        />
      </div>
      <div>
        <Select
          value={searchParams.get("category") ?? ""}
          onChange={(value) => setParam("category", value)}
          options={{ "": "All Categories", ...CATEGORIES }}
        />
      </div>
      <div>
        <Select
          value={searchParams.get("jobType") ?? ""}
          onChange={(value) => setParam("jobType", value)}
          options={{ "": "All Types", ...JOB_TYPE_LABELS }}
        />
      </div>
      <div>
        <Button
          onClick={() => setParam("remote", !remoteFilter)}
          Icon={<Globe />}
          rounded
          type="Outline"
        >
          Remote
        </Button>
      </div>
      <div>
        <Button onClick={resetFilter} type="Ghost">
          Reset
        </Button>
      </div>
    </div>
  );
}
