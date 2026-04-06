import { useEffect, useRef, useState } from "react";

import type { Column } from "./Column";

function Toolbar <
  T extends {id: number},
  K extends keyof T
> ({
   columns, setColumns
 }: {
   columns: Column<T, K>[];
   setColumns: React.Dispatch<React.SetStateAction<Column<T, K>[]>>;
 }) {
  const [open, setOpen] = useState<boolean>(false);

  function toggleColumn(column: Column<T, K>) {

    function toggle(cols: Column<T, K>[]): Column<T, K>[] {
      return cols.map(col => {
        if (col.key === column.key) {
          return { ...col, hidden: !col.hidden };
        }

        // If it has children, recurse
        if (col.children) {
          return {
            ...col,
            children: toggle(col.children),
          };
        }

        return col;
      });
    }

    setColumns(prev => toggle(prev));
  }
  
  const dataColumns: Column<T, K>[] = [];

  function dfs(columns: Column<T, K>[]) {
    columns
      .filter(column => !column.render)
      .forEach(column => {
        if (column.children && column.children.length > 0) {
          dfs(column.children);
        } else {
          dataColumns.push(column);
        }
      })
  }
  dfs(columns);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <caption>
      <div className='toolbar'>
        <input type="text" placeholder='Filter emails...'/>
        
        <button className="hamburger" onClick={() => setOpen(prev => !prev)}>☰</button>

        {
          open && (
            <div className="dropdown" ref={dropdownRef}>
              {
                dataColumns.map((column, i) =>
                  column.key && (
                    <label key={i} className="dropdown-item">
                      <input
                        type="checkbox"
                        checked={column.hidden !== true}
                        onChange={() => toggleColumn(column)}
                      />
                      {column.label}
                    </label>
                  )
                )
              }
            </div>
          )
        }
      </div>
    </caption>
  )
}

export default Toolbar;