"use client";

import { College } from "@/lib/types";
import { formatCurrency, formatPercent, formatNumber } from "@/lib/utils";
import { XMarkIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";

interface ComparisonTableProps {
  colleges: College[];
  onRemove: (id: string) => void;
}

interface MetricConfig {
  label: string;
  getValue: (c: College) => string;
  getRaw: (c: College) => number;
  bestIs: "low" | "high";
}

const metrics: MetricConfig[] = [
  {
    label: "Acceptance Rate",
    getValue: (c) => formatPercent(c.acceptanceRate),
    getRaw: (c) => c.acceptanceRate,
    bestIs: "low",
  },
  {
    label: "Graduation Rate",
    getValue: (c) => formatPercent(c.graduationRate),
    getRaw: (c) => c.graduationRate,
    bestIs: "high",
  },
  {
    label: "In-State Tuition",
    getValue: (c) => formatCurrency(c.tuitionInState),
    getRaw: (c) => c.tuitionInState,
    bestIs: "low",
  },
  {
    label: "Out-of-State Tuition",
    getValue: (c) => formatCurrency(c.tuitionOutOfState),
    getRaw: (c) => c.tuitionOutOfState,
    bestIs: "low",
  },
  {
    label: "Room & Board",
    getValue: (c) => formatCurrency(c.roomAndBoard),
    getRaw: (c) => c.roomAndBoard,
    bestIs: "low",
  },
  {
    label: "Avg. Aid Awarded",
    getValue: (c) => formatCurrency(c.averageAidAwarded),
    getRaw: (c) => c.averageAidAwarded,
    bestIs: "high",
  },
  {
    label: "Student Body Size",
    getValue: (c) => formatNumber(c.studentBodySize),
    getRaw: (c) => c.studentBodySize,
    bestIs: "high",
  },
  {
    label: "Student:Faculty",
    getValue: (c) => c.studentFacultyRatio,
    getRaw: (c) => parseInt(c.studentFacultyRatio),
    bestIs: "low",
  },
  {
    label: "SAT Range",
    getValue: (c) => c.satRange,
    getRaw: (c) => parseInt(c.satRange.split("-")[1] || c.satRange),
    bestIs: "high",
  },
  {
    label: "ACT Range",
    getValue: (c) => c.actRange,
    getRaw: (c) => parseInt(c.actRange.split("-")[1] || c.actRange),
    bestIs: "high",
  },
];

function getBestIndex(colleges: College[], metric: MetricConfig): number {
  if (colleges.length < 2) return -1;
  const values = colleges.map((c) => metric.getRaw(c));
  if (metric.bestIs === "low") {
    const min = Math.min(...values);
    return values.indexOf(min);
  }
  const max = Math.max(...values);
  return values.indexOf(max);
}

export function ComparisonTable({ colleges, onRemove }: ComparisonTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="sticky left-0 bg-gray-50 z-10 p-3 text-left text-sm font-medium text-gray-500 min-w-[140px]">
              Metric
            </th>
            {colleges.map((college) => (
              <th
                key={college.id}
                className="p-3 text-center min-w-[180px] bg-white"
              >
                <div className="flex items-center justify-center gap-2">
                  <div>
                    <p className="font-display font-bold text-gray-900">
                      {college.nickname || college.name}
                    </p>
                    <p className="text-xs text-gray-500 font-normal">
                      {college.city}, {college.state}
                    </p>
                  </div>
                  <button
                    onClick={() => onRemove(college.id)}
                    className="p-1 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-t border-gray-100">
            <td className="sticky left-0 bg-gray-50 z-10 p-3 text-sm font-medium text-gray-500">
              Type
            </td>
            {colleges.map((c) => (
              <td key={c.id} className="p-3 text-center text-sm bg-white">
                <span
                  className={clsx(
                    "px-2 py-0.5 rounded-full text-xs font-medium",
                    c.type === "public"
                      ? "bg-accent-100 text-accent-700"
                      : "bg-primary-100 text-primary-700"
                  )}
                >
                  {c.type === "public" ? "Public" : "Private"}
                </span>
              </td>
            ))}
          </tr>
          <tr className="border-t border-gray-100">
            <td className="sticky left-0 bg-gray-50 z-10 p-3 text-sm font-medium text-gray-500">
              Setting
            </td>
            {colleges.map((c) => (
              <td key={c.id} className="p-3 text-center text-sm capitalize bg-white">
                {c.setting}
              </td>
            ))}
          </tr>
          {metrics.map((metric) => {
            const bestIdx = getBestIndex(colleges, metric);
            return (
              <tr key={metric.label} className="border-t border-gray-100">
                <td className="sticky left-0 bg-gray-50 z-10 p-3 text-sm font-medium text-gray-500">
                  {metric.label}
                </td>
                {colleges.map((college, idx) => (
                  <td
                    key={college.id}
                    className={clsx(
                      "p-3 text-center text-sm font-medium",
                      idx === bestIdx
                        ? "bg-accent-50 text-accent-700"
                        : "bg-white text-gray-800"
                    )}
                  >
                    {metric.getValue(college)}
                  </td>
                ))}
              </tr>
            );
          })}
          <tr className="border-t border-gray-100">
            <td className="sticky left-0 bg-gray-50 z-10 p-3 text-sm font-medium text-gray-500">
              Popular Majors
            </td>
            {colleges.map((c) => (
              <td key={c.id} className="p-3 text-center text-sm bg-white">
                <div className="flex flex-wrap justify-center gap-1">
                  {c.popularMajors.map((m) => (
                    <span
                      key={m}
                      className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
