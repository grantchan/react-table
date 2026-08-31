import { useId } from "react";
import type { Column } from "../Column";
import { useColumnContext } from "../contexts/ColumnContext";
import { useGroupContext } from "../contexts/GroupContext";

function ColumnsButton<
  T extends {id: number},
  K extends keyof T
>({
  columns
}: {
  columns: Column<T, K>[];
}) {
  const { setColumns } = useColumnContext();
  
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

  const { groupBy, setGroupBy } = useGroupContext();

  const id = useId();
  const columnsPopoverId = `${id}-columns-popover`;
  const groupsPopoverId = `${id}-groups-popover`;
  
  return <>
    <button
      className="columns-popover-btn"
      popoverTarget={columnsPopoverId}
    >
      Columns
    </button>

    {/* Columns Dropdown Menu */}
    <div
      id={columnsPopoverId}
      popover="auto"
      className="dropdown columns-dropdown"
    >
      {
        columns.map((column, i) => 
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

      {
        columns
          .filter(col => col.groupable)
          .length > 0
          && (
            <button
              className="dropdown-item groups-popover-btn"
              popoverTarget={groupsPopoverId}
            >
              Group by →
            </button>
          )
      }

      {/* Group popover */}
      <div id={groupsPopoverId} popover="auto" className="dropdown groups-dropdown">
        <label className="dropdown-item">
          <input
            type="radio"
            name={`${groupsPopoverId}-group-by`}
            checked={!groupBy}
            onChange={() => setGroupBy(undefined)}
          />
          None
        </label>
        {
          columns
            .filter(col => col.groupable)
            .map((column, i) => (
              <label key={i} className="dropdown-item">
                <input
                  type="radio"
                  name={`${groupsPopoverId}-group-by`}
                  checked={groupBy === column}
                  onChange={() => setGroupBy(column)}
                />
                {column.label}
              </label>
            ))
        }
      </div>
    </div>
  </>
}

export default ColumnsButton;