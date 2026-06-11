"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

interface SelectionContextValue {
  selected: string[];
  addCollege: (id: string) => void;
  removeCollege: (id: string) => void;
  clearSelection: () => void;
  isSelected: (id: string) => boolean;
  canAdd: boolean;
}

const SelectionContext = createContext<SelectionContextValue | null>(null);

const STORAGE_KEY = "college-picker-selection";
const MAX_SELECTION = 4;

export function SelectionProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setSelected(JSON.parse(stored));
      } catch {}
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selected));
    }
  }, [selected, hydrated]);

  const addCollege = useCallback((id: string) => {
    setSelected((prev) => {
      if (prev.includes(id) || prev.length >= MAX_SELECTION) return prev;
      return [...prev, id];
    });
  }, []);

  const removeCollege = useCallback((id: string) => {
    setSelected((prev) => prev.filter((s) => s !== id));
  }, []);

  const clearSelection = useCallback(() => {
    setSelected([]);
  }, []);

  const isSelected = useCallback(
    (id: string) => selected.includes(id),
    [selected]
  );

  const canAdd = selected.length < MAX_SELECTION;

  return (
    <SelectionContext.Provider
      value={{ selected, addCollege, removeCollege, clearSelection, isSelected, canAdd }}
    >
      {children}
    </SelectionContext.Provider>
  );
}

export function useCollegeSelection() {
  const context = useContext(SelectionContext);
  if (!context) {
    throw new Error("useCollegeSelection must be used within SelectionProvider");
  }
  return context;
}
