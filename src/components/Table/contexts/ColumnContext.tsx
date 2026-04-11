import { createContext, useContext, useState } from "react";
import type { Column } from "../Column";

export type ColumnContextType<
  T extends {id: number},
  K extends keyof T
> = {
  columns: Column<T, K>[];
  setColumns: React.Dispatch<React.SetStateAction<Column<T, K>[]>>;
}

const Context = createContext<ColumnContextType<any, any> | null>(null);

export function useColumnContext() {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("ColumnContext doesn't exist");

  return ctx;
}

function ColumnContext<
  T extends {id: number},
  K extends keyof T>({
  dataColumns,
  children
}: {
  dataColumns: Column<T, K>[];
  children: React.ReactNode;
}) {
  const [columns, setColumns] = useState<Column<T, K>[]>(dataColumns);

  return <Context.Provider value={{columns, setColumns}}>
    { children }
  </Context.Provider>
}

export default ColumnContext;
