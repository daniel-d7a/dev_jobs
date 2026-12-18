"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "./Button";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  url: string;
}

export default function Pagination({
  totalPages,
  currentPage,
  url,
}: PaginationProps) {
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  const searchParams = useSearchParams();
  const router = useRouter();

  function goNext() {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(currentPage + 1));
    router.push(`${url}?${params.toString()}`);
  }

  function goPrev() {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(currentPage - 1));
    router.push(`${url}?${params.toString()}`);
  }

  return (
    <div className="flex gap-4 items-center">
      <Button
        onClick={() => goPrev()}
        Icon={<ChevronLeft />}
        disabled={isFirstPage}
      >
        Prev
      </Button>
      <p>
        page {currentPage} of {totalPages}
      </p>

      <Button
        onClick={() => goNext()}
        IconPosition="end"
        Icon={<ChevronRight />}
        disabled={isLastPage}
      >
        Next
      </Button>
    </div>
  );
}
