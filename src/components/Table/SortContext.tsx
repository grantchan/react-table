import { createContext, useContext, useState } from "react"
import type { Column } from "./Column"

export interface SortContextType<
  T extends {id: number},
  K extends keyof T
> {
  sortBy?: {
    column: Column<T, K> | null,
    direction: 'asc' | 'desc'
  },
  onSortByChange: (newSortBy: { column: Column<T, K> | null }) => void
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

  function onSortByChange(newSortBy: { column: Column<T, K> | null }) {
    setSortBy((prev) => {
      if (prev.column === newSortBy.column) {
        return {
          column: prev.column,
          direction: prev.direction === 'asc' ? 'desc' : 'asc'
        };
      }
      return {
        column: newSortBy.column,
        direction: 'asc'
      };
    });
  }

  // const [groupBy, setGroupBy] = useState<Column<T, K>>();
  
  return (
    <Context.Provider value={{sortBy, onSortByChange/*, groupBy, setGroupBy*/}}>
      { children }
    </Context.Provider>
  )
}

export default SortContext;