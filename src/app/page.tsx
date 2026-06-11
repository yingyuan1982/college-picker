"use client";

import { useState, useMemo } from "react";
import { SearchBar } from "@/components/SearchBar";
import { FilterPanel } from "@/components/FilterPanel";
import { CollegeGrid } from "@/components/CollegeGrid";
import { CompareBar } from "@/components/CompareBar";
import { getAllColleges, filterColleges } from "@/lib/colleges";
import { FilterState } from "@/lib/types";

const allColleges = getAllColleges();
const allStates = [...new Set(allColleges.map((c) => c.state))].sort();

const defaultFilters: FilterState = {
  query: "",
  states: [],
  type: "all",
  tuitionMax: 80000,
  acceptanceRateMax: 100,
};

export default function HomePage() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const filteredColleges = useMemo(
    () => filterColleges(allColleges, filters),
    [filters]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
      <section className="text-center mb-8">
        <h1 className="font-display text-4xl font-bold text-gray-900 mb-2">
          Find Your Perfect College
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Search, filter, and compare colleges side-by-side to make the best
          decision for your future.
        </p>
      </section>

      <div className="mb-6 max-w-xl mx-auto">
        <SearchBar
          value={filters.query}
          onChange={(query) => setFilters((f) => ({ ...f, query }))}
        />
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <aside className="lg:w-64 shrink-0">
          <FilterPanel
            filters={filters}
            onChange={setFilters}
            allStates={allStates}
          />
        </aside>
        <div className="flex-1">
          <p className="text-sm text-gray-500 mb-3">
            {filteredColleges.length} college{filteredColleges.length !== 1 && "s"} found
          </p>
          <CollegeGrid colleges={filteredColleges} />
        </div>
      </div>

      <CompareBar />
    </div>
  );
}
