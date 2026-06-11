"use client";

import { College } from "@/lib/types";
import { CollegeCard } from "./CollegeCard";

interface CollegeGridProps {
  colleges: College[];
}

export function CollegeGrid({ colleges }: CollegeGridProps) {
  if (colleges.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No colleges match your filters.</p>
        <p className="text-gray-400 text-sm mt-1">Try broadening your search.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {colleges.map((college) => (
        <CollegeCard key={college.id} college={college} />
      ))}
    </div>
  );
}
