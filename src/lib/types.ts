export interface College {
  id: string;
  name: string;
  nickname?: string;
  city: string;
  state: string;
  type: "public" | "private";
  setting: "urban" | "suburban" | "rural";
  acceptanceRate: number;
  graduationRate: number;
  studentBodySize: number;
  studentFacultyRatio: string;
  popularMajors: string[];
  tuitionInState: number;
  tuitionOutOfState: number;
  roomAndBoard: number;
  averageAidAwarded: number;
  satRange: string;
  actRange: string;
  description: string;
  website: string;
}

export interface FilterState {
  query: string;
  states: string[];
  type: "all" | "public" | "private";
  tuitionMax: number;
  acceptanceRateMax: number;
}
