"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/designs/atoms/pagination";

type PaginationBlockProps = {
  totalPages: number;
  initialPage?: number;
  onPageChange?: (page: number) => void;
};

export function PaginationBlock({
  totalPages,
  initialPage = 1,
  onPageChange,
}: PaginationBlockProps) {
  const [currentPage, setCurrentPage] = useState<number>(initialPage);
  const [visiblePages, setVisiblePages] = useState<(string | number)[]>([]);
  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    if (onPageChange) {
      onPageChange(page);
    }
  };

  const renderPageLinks = useCallback(() => {
    if (totalPages === 1) return [1];
    const pages: (number | string)[] = [];
    const rangeStart = Math.max(2, currentPage);
    const rangeEnd = Math.min(totalPages - 1, currentPage);

    for (let i = rangeStart; i <= rangeEnd; i++) {
      pages.push(i);
    }

    if (currentPage > 2) {
      pages.unshift("...");
    }

    if (currentPage < totalPages - 1) {
      pages.push("...");
    }
    return [1, ...pages, totalPages];
  }, [currentPage, totalPages]);

  useEffect(() => {
    setVisiblePages(renderPageLinks());
  }, [renderPageLinks]);

  return (
    <Pagination className="flex justify-center items-center mt-4 text-sm md:text-base">
      <PaginationContent className="relative w-full justify-center gap-4">
        {/* Previous Button */}
        <PaginationItem className="md:static absolute top-10 left-0">
          <PaginationPrevious
            className={`px-3 py-1 rounded-md transition-colors ${
              currentPage === 1
                ? "text-gray-400 cursor-not-allowed"
                : "text-black hover:bg-gradient-to-r from-[#9147DC] to-[#FF732C] hover:text-white"
            }`}
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handlePageChange(currentPage - 1);
            }}
          />
        </PaginationItem>

        {/* Page Numbers */}
        {visiblePages.map((page, index) =>
          typeof page === "number" ? (
            <PaginationItem key={index}>
              <PaginationLink
                href="#"
                isActive={page === currentPage}
                className={`px-3 py-1 rounded-md transition-colors ${
                  page === currentPage
                    ? "bg-gradient-to-r from-[#9147DC] to-[#FF732C] text-white"
                    : "text-black hover:bg-gradient-to-r from-[#9147DC] to-[#FF732C] hover:text-white"
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  handlePageChange(page);
                }}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ) : (
            <PaginationEllipsis key={index} />
          ),
        )}

        {/* Next Button */}
        <PaginationItem className="md:static absolute top-10 right-0">
          <PaginationNext
            className={`px-3 py-1 rounded-md transition-colors ${
              currentPage === totalPages
                ? "text-gray-400 cursor-not-allowed"
                : "text-black hover:bg-gradient-to-r from-[#9147DC] to-[#FF732C] hover:text-white"
            }`}
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handlePageChange(currentPage + 1);
            }}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
