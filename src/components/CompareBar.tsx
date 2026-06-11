"use client";

import Link from "next/link";
import { useCollegeSelection } from "@/hooks/useCollegeSelection";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { getAllColleges } from "@/lib/colleges";

export function CompareBar() {
  const { selected, removeCollege, clearSelection } = useCollegeSelection();

  if (selected.length === 0) return null;

  const colleges = getAllColleges();
  const selectedColleges = selected
    .map((id) => colleges.find((c) => c.id === id))
    .filter(Boolean);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 animate-slide-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap min-w-0">
          {selectedColleges.map((college) => (
            <span
              key={college!.id}
              className="inline-flex items-center gap-1 bg-primary-50 text-primary-700 text-sm font-medium pl-3 pr-1 py-1 rounded-full border border-primary-200"
            >
              {college!.nickname || college!.name}
              <button
                onClick={() => removeCollege(college!.id)}
                className="p-0.5 hover:bg-primary-200 rounded-full transition-colors"
              >
                <XMarkIcon className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}
          <button
            onClick={clearSelection}
            className="text-xs text-gray-400 hover:text-gray-600 ml-1"
          >
            Clear all
          </button>
        </div>

        <Link
          href={`/compare?ids=${selected.join(",")}`}
          className={`shrink-0 px-5 py-2 rounded-lg text-sm font-semibold transition-colors ${
            selected.length >= 2
              ? "bg-primary-600 text-white hover:bg-primary-700"
              : "bg-gray-200 text-gray-400 pointer-events-none"
          }`}
        >
          Compare ({selected.length})
        </Link>
      </div>
    </div>
  );
}
