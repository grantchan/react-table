import { createContext, useContext, useState } from "react";

export interface FilterContextType {
  filters: Record<string, FilterState>,
  setFilters: React.Dispatch<React.SetStateAction<Record<string, FilterState>>>
}

const Context = createContext<FilterContextType | null>(null);

export function useFilterContext(): FilterContextType {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("FilterContext doesn't exist");

  return ctx;
}

function FilterContext({
  children
}: {
  children: React.ReactNode
}) {
  const [filters, setFilters] = useState<Record<string, FilterState>>({});

  return (
    <Context.Provider value={{filters, setFilters}}>
      { children }
    </Context.Provider>
  )
}

export default FilterContext;

