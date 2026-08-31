import { createContext, useContext, useState } from "react";

export interface PaginationContextType {
  currentPage: number,
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>
}

const Context = createContext<PaginationContextType | null>(null);

export function usePaginationContext(): PaginationContextType {
  const ctx = useContext(Context);

  if (!ctx) throw new Error("PaginationContext doesn't exist");

  return ctx;
}

function PaginationContext({
  children
}: {
  children: React.ReactNode
}) {
  const [currentPage, setCurrentPage] = useState<number>(1);

  return (
    <Context.Provider value={{ currentPage, setCurrentPage }}>
      { children }
    </Context.Provider>
  )
}

export default PaginationContext;