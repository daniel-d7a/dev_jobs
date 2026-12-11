import { Search } from "lucide-react";
import Button from "../UI/Button";
export default function HomeSearch() {
  return (
    <div className="bg-white w-full flex items-center justify-between p-2 ps-4 gap-4 mt-6 border border-[#E4E4E7] rounded-lg">
      <div>
        <Search size={20} />
      </div>
      <div>
        <input
          className="w-90 py-1 px-2 border-0 outline-0"
          placeholder="Search roles, stacks, or companies..."
        />
      </div>
      <div>
        <Button>Find Jobs</Button>
      </div>
    </div>
  );
}
