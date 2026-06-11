import collegesData from "@/data/colleges.json";
import { College, FilterState } from "./types";

export function getAllColleges(): College[] {
  return collegesData as College[];
}

export function getCollegesByIds(ids: string[]): College[] {
  const data = collegesData as College[];
  return ids.map((id) => data.find((c) => c.id === id)).filter(Boolean) as College[];
}

export function filterColleges(colleges: College[], filters: FilterState): College[] {
  return colleges.filter((college) => {
    if (filters.query) {
      const q = filters.query.toLowerCase();
      const matchesName = college.name.toLowerCase().includes(q);
      const matchesNickname = college.nickname?.toLowerCase().includes(q);
      const matchesState = college.state.toLowerCase().includes(q);
      const matchesCity = college.city.toLowerCase().includes(q);
      const matchesMajor = college.popularMajors.some((m) =>
        m.toLowerCase().includes(q)
      );
      if (!matchesName && !matchesNickname && !matchesState && !matchesCity && !matchesMajor) {
        return false;
      }
    }

    if (filters.type !== "all" && college.type !== filters.type) {
      return false;
    }

    if (filters.states.length > 0 && !filters.states.includes(college.state)) {
      return false;
    }

    if (college.tuitionOutOfState > filters.tuitionMax) {
      return false;
    }

    if (college.acceptanceRate > filters.acceptanceRateMax) {
      return false;
    }

    return true;
  });
}
