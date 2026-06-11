"use client";

import { FilterState } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

interface FilterPanelProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  allStates: string[];
}

export function FilterPanel({ filters, onChange, allStates }: FilterPanelProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm space-y-4">
      <h3 className="font-display font-semibold text-gray-800">Filters</h3>

      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          School Type
        </label>
        <select
          value={filters.type}
          onChange={(e) =>
            onChange({ ...filters, type: e.target.value as FilterState["type"] })
          }
          className="w-full rounded-lg border border-gray-200 py-2 px-3 text-sm bg-white"
        >
          <option value="all">All</option>
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          State
        </label>
        <select
          value={filters.states[0] || ""}
          onChange={(e) =>
            onChange({
              ...filters,
              states: e.target.value ? [e.target.value] : [],
            })
          }
          className="w-full rounded-lg border border-gray-200 py-2 px-3 text-sm bg-white"
        >
          <option value="">Any state</option>
          {allStates.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Max Tuition: {formatCurrency(filters.tuitionMax)}
        </label>
        <input
          type="range"
          min={5000}
          max={80000}
          step={1000}
          value={filters.tuitionMax}
          onChange={(e) =>
            onChange({ ...filters, tuitionMax: Number(e.target.value) })
          }
          className="w-full accent-primary-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>$5k</span>
          <span>$80k</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Max Acceptance Rate: {filters.acceptanceRateMax}%
        </label>
        <input
          type="range"
          min={1}
          max={100}
          step={1}
          value={filters.acceptanceRateMax}
          onChange={(e) =>
            onChange({ ...filters, acceptanceRateMax: Number(e.target.value) })
          }
          className="w-full accent-primary-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>1%</span>
          <span>100%</span>
        </div>
      </div>

      <button
        onClick={() =>
          onChange({
            query: filters.query,
            states: [],
            type: "all",
            tuitionMax: 80000,
            acceptanceRateMax: 100,
          })
        }
        className="text-sm text-primary-600 hover:text-primary-700 font-medium"
      >
        Clear filters
      </button>
    </div>
  );
}
