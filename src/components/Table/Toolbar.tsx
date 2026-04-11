import type { Column } from "./Column";
import { useGroupContext } from "./contexts/GroupContext";

import "./Toolbar.css";

function Toolbar<
  T extends { id: number },
  K extends keyof T
>({
  columns, setColumns
}: {
  columns: Column<T, K>[];
  setColumns: React.Dispatch<React.SetStateAction<Column<T, K>[]>>;
}) {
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

  const {groupBy, setGroupBy} = useGroupContext();

  return (
    <caption>
      <div className="toolbar">
        <button>
          New Item
        </button>

        <button
          className="hamburger"
          popoverTarget="columns-popover"
        >
          ☰
        </button>

        <div id="columns-popover" popover="auto" className="dropdown">
          {dataColumns.map(
            (column, i) =>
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
          )}

          {dataColumns
             .filter(col => col.groupable)
             .length > 0 && (<button
            className="dropdown-item submenu-trigger"
            popoverTarget="groupby-popover"
          >
            Group by →
          </button>)
          }
        </div>

        {/* Submenu popover */}
        <div id="groupby-popover" popover="auto" className="dropdown submenu">
          {dataColumns
            .filter(col => col.groupable)
            .map((column, i) => (
              <label key={i} className="dropdown-item">
                <input
                  type="checkbox"
                  checked={groupBy === column}
                  onChange={() => setGroupBy((groupBy === column) ? undefined : column)}
                />
                {column.label}
              </label>
            ))}
        </div>
      </div>
    </caption>
  )
}

export default Toolbar;