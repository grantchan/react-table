import { useState } from "react";
import type { Column } from "./Column";

function Toolbar({columns, setColumns} : {
  columns: Column[];
  setColumns: React.Dispatch<React.SetStateAction<Column[]>>;
}) {
  const [open, setOpen] = useState<boolean>(false);

  function toggleColumn(key?: string) {
    if (!key) return;

    setColumns(prev =>
      prev.map(col =>
        col.key === key
          ? { ...col, hidden: !col.hidden }
          : col
      )
    );
  }
  return (
    <caption>
      <div className='toolbar'>
        <input type="text" placeholder='Filter emails...'/>
        
        <button className="hamburger" onClick={() => setOpen(prev => !prev)}>☰</button>

        {open && (
          <div className="dropdown">
            {columns.map((col, i) =>
              col.key && (
                <label key={i} className="dropdown-item">
                  <input
                    type="checkbox"
                    checked={col.hidden !== true}
                    onChange={() => toggleColumn(col.key)}
                  />
                  {col.label}
                </label>
              )
            )}
          </div>
          )
        }
      </div>
    </caption>
  )
}

export default Toolbar;