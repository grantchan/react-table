import { createContext, useContext, useState } from "react";

export interface UserTableContextType {
  selected: Set<number>,
  toggleSelect: (id: number) => void,

  folded: Set<number>,
  toggleFold: (id: number) => void  
};

const Context = createContext<UserTableContextType | null>(null);

export function useTableContext(): UserTableContextType {
  const ctx = useContext(Context);
  if (!ctx) {
    throw new Error("ColumnContext doesn't exist");
  }

  return ctx;
}

function UserTableContext({
  children
}: {
  children: React.ReactNode
}) {

  const [selected, setSelected] = useState<Set<number>>(new Set<number>());

  function toggleSelect(id: number) {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const [folded, setFolded] = useState<Set<number>>(new Set<number>());

  function toggleFold(id: number) {
    setFolded(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <Context.Provider value={{selected, toggleSelect, folded, toggleFold}}>
      { children }
    </Context.Provider>
  )
}

export default UserTableContext;