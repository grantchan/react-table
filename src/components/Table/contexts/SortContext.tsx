import { createContext, useContext, useState } from "react"
import type { Column } from "../Column"

export interface SortContextType<
  T extends {id: number},
  K extends keyof T
> {
  sortBy: {
    column: Column<T, K> | null,
    direction: 'asc' | 'desc'
  },
  setSortBy: React.Dispatch<React.SetStateAction<{
    column: Column<T, K> | null;
    direction: "asc" | "desc";
  }>>,
  sortFn: (a: T, b: T) => number;
}

const Context = createContext<SortContextType<any, any> | null>(null);

export function useSortContext(): SortContextType<any, any> {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("SortContext doesn't exist");

  return ctx;
}

function SortContext<
  T extends {id: number},
  K extends keyof T
>({
  children
}: {
  children: React.ReactNode
}) {

  const [sortBy, setSortBy] = useState<{
    column: Column<T, K> | null,
    direction: 'asc' | 'desc'
  }> ({
    column: null,
    direction: 'asc'
  });

  function sortFn(a: T, b: T) {
    const sortColumn = sortBy.column;
    const direction = sortBy.direction;

    if (!sortColumn) return 0;

    if (sortColumn.sortFn) {
      return sortColumn.sortFn(a, b, direction);
    }

    if (!sortColumn.key) return 0;

    const key = sortColumn.key;

    const valA = a[key];
    const valB = b[key];

    // null handling
    if (valA == null && valB == null) return 0;
    if (valA == null) return direction === 'asc' ? 1 : -1;
    if (valB == null) return direction === 'asc' ? -1 : 1;

    // string
    if (typeof valA === 'string' && typeof valB === 'string') {
      const result = valA.localeCompare(valB, undefined, { sensitivity: 'base' });
      return direction === 'asc' ? result : -result;
    }

    // number
    if (typeof valA === 'number' && typeof valB === 'number') {
      return direction === 'asc'
        ? valA - valB
        : valB - valA;
    }

    // fallback
    if (valA > valB) return direction === 'asc' ? 1 : -1;
    if (valA < valB) return direction === 'asc' ? -1 : 1;

    return 0;
  }
  
  return (
    <Context.Provider value={{sortBy, setSortBy, sortFn}}>
      { children }
    </Context.Provider>
  )
}

export default SortContext;