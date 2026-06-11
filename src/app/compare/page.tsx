"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { getCollegesByIds } from "@/lib/colleges";
import { ComparisonTable } from "@/components/ComparisonTable";
import { useCollegeSelection } from "@/hooks/useCollegeSelection";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { Suspense } from "react";

function CompareContent() {
  const searchParams = useSearchParams();
  const { removeCollege } = useCollegeSelection();

  const idsParam = searchParams.get("ids") || "";
  const ids = idsParam.split(",").filter(Boolean);
  const colleges = getCollegesByIds(ids);

  if (colleges.length < 2) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-4">
          Compare Colleges
        </h1>
        <p className="text-gray-500 mb-6">
          Select at least 2 colleges from the search page to compare them side-by-side.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Back to Search
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900">
            Compare Colleges
          </h1>
          <p className="text-gray-500 mt-1">
            Side-by-side comparison of {colleges.length} schools. Green highlights show the best value.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Back to Search
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <ComparisonTable colleges={colleges} onRemove={removeCollege} />
      </div>
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-gray-500">
          Loading comparison...
        </div>
      }
    >
      <CompareContent />
    </Suspense>
  );
}
