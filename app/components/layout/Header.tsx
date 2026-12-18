import { ChevronsRightLeftOffset, Plus } from "lucide-react";
import Link from "next/link";
import Button from "../UI/Button";

export default function Header() {
  return (
    <nav className="flex items-center justify-between py-4 px-22 border-b border-[#e4e4e7]">
      <div className="flex items-center gap-4">
        <div className="bg-zinc-900 size-8 rounded-md grid place-content-center">
          <ChevronsRightLeftOffset color="#ffffff" />
        </div>
        <p className="font-bold">DevJobs</p>
      </div>
      <Link href="/jobs">Browse Jobs</Link>
      <div className="flex items-center gap-4">
        <p>Sign in</p>
        <Button rounded Icon={<Plus />}>
          Create Account
        </Button>
      </div>
    </nav>
  );
}
