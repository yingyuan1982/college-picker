"use client";

import { College } from "@/lib/types";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { useCollegeSelection } from "@/hooks/useCollegeSelection";
import { CheckIcon, PlusIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";

interface CollegeCardProps {
  college: College;
}

export function CollegeCard({ college }: CollegeCardProps) {
  const { addCollege, removeCollege, isSelected, canAdd } = useCollegeSelection();
  const selected = isSelected(college.id);

  const handleToggle = () => {
    if (selected) {
      removeCollege(college.id);
    } else if (canAdd) {
      addCollege(college.id);
    }
  };

  return (
    <div
      className={clsx(
        "bg-white rounded-xl border p-5 shadow-sm transition-all hover:shadow-md",
        selected ? "border-primary-400 ring-2 ring-primary-100" : "border-gray-200"
      )}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <h3 className="font-display font-bold text-gray-900 leading-tight">
            {college.nickname || college.name}
          </h3>
          <p className="text-sm text-gray-500">
            {college.city}, {college.state}
          </p>
        </div>
        <span
          className={clsx(
            "text-xs font-medium px-2 py-1 rounded-full shrink-0",
            college.type === "public"
              ? "bg-accent-100 text-accent-700"
              : "bg-primary-100 text-primary-700"
          )}
        >
          {college.type === "public" ? "Public" : "Private"}
        </span>
      </div>

      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{college.description}</p>

      <div className="grid grid-cols-2 gap-2 text-sm mb-4">
        <div>
          <span className="text-gray-400 text-xs">Acceptance</span>
          <p className="font-semibold text-gray-800">{formatPercent(college.acceptanceRate)}</p>
        </div>
        <div>
          <span className="text-gray-400 text-xs">Tuition (OOS)</span>
          <p className="font-semibold text-gray-800">{formatCurrency(college.tuitionOutOfState)}</p>
        </div>
        <div>
          <span className="text-gray-400 text-xs">Students</span>
          <p className="font-semibold text-gray-800">{college.studentBodySize.toLocaleString()}</p>
        </div>
        <div>
          <span className="text-gray-400 text-xs">Grad Rate</span>
          <p className="font-semibold text-gray-800">{formatPercent(college.graduationRate)}</p>
        </div>
      </div>

      <button
        onClick={handleToggle}
        disabled={!selected && !canAdd}
        className={clsx(
          "w-full py-2 px-4 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors",
          selected
            ? "bg-primary-600 text-white hover:bg-primary-700"
            : canAdd
            ? "bg-primary-50 text-primary-700 hover:bg-primary-100 border border-primary-200"
            : "bg-gray-100 text-gray-400 cursor-not-allowed"
        )}
      >
        {selected ? (
          <>
            <CheckIcon className="h-4 w-4" />
            Selected
          </>
        ) : (
          <>
            <PlusIcon className="h-4 w-4" />
            Add to Compare
          </>
        )}
      </button>
    </div>
  );
}
