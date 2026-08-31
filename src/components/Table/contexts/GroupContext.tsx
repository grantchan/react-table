import { createContext, useContext, useState } from "react";
import type { Column } from "../Column";

export interface GroupContextType<
  T extends {id: number},
  K extends keyof T
> {
  groupBy?: Column<T, K>,
  setGroupBy: React.Dispatch<React.SetStateAction<Column<T, K> | undefined>>,
  direction: 'asc' | 'desc',
  setDirection: React.Dispatch<React.SetStateAction<"asc" | "desc">>
}

const Context = createContext<GroupContextType<any, any> | null>(null);

export function useGroupContext(): GroupContextType<any, any> {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("GroupContext doesn't exist");

  return ctx;
}

function GroupContext<
  T extends {id: number},
  K extends keyof T
>({
  children
}: {
  children: React.ReactNode
}) {
  const [groupBy, setGroupBy] = useState<Column<T, K>>();
  const [direction, setDirection] = useState<'asc' | 'desc'>('asc');
  
  return (
    <Context.Provider value={{groupBy, setGroupBy, direction, setDirection}}>
      { children }
    </Context.Provider>
  )
}

export default GroupContext;