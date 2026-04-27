import { useState } from 'react';

import type { Column } from './Column';
import { countLeaves } from './Column';
import { useSortContext } from './contexts/SortContext';
import { useColumnContext } from './contexts/ColumnContext';

function Head <
  T extends {id: number},
  K extends keyof T
> () {
  // Table header rows and initial column widths.
  const rows: Column<T, K>[][] = [];
  const initalWidths: number[][] = [];

  let maxDepth = 0;

  function buildRows(columns: Column<T, K>[], depth: number) {
    maxDepth = Math.max(maxDepth, depth);

    rows[depth] = rows[depth] || [];
    initalWidths[depth] = initalWidths[depth] || [];

    columns.filter(column => !column.hidden)
      .forEach(column => {        
        rows[depth].push(column);
        initalWidths[depth].push(column.width || 100); // default width if undefined

        if (column.children && column.children.length > 0) {
          buildRows(column.children, depth + 1);
        }
      });
  }

  const {columns} = useColumnContext();
  
  buildRows(columns, 0);

  const [columnWidths, setColumnWidths] = useState(() => initalWidths);

  // handle column resize
  const startResizing =
    (rowIndex: number, colIndex: number) =>
      (e: React.MouseEvent<HTMLDivElement>) => {
        const startX = e.clientX;
        const startWidth = columnWidths[rowIndex][colIndex];

        const onMouseMove = (event: MouseEvent) => {
          const newWidth = startWidth + (event.clientX - startX);

          setColumnWidths((prevWidths) => {
            const newWidths = prevWidths.map(row => [...row]);
            newWidths[rowIndex][colIndex] = newWidth;

            return newWidths;
          });
        };

        const onMouseUp = () => {
          document.removeEventListener("mousemove", onMouseMove);
          document.removeEventListener("mouseup", onMouseUp);
        };

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);
      }

  const {sortBy, setSortBy} = useSortContext();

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

  return (
    <thead>
      {
        // Render each header row
        rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {
              row.map((col, colIndex) => {
                const colSpan = countLeaves(col);
                
                if (colSpan === 0) return;

                const rowSpan =
                  (col.children && col.children.length > 0 && col.label !== col.children[0].label)
                    ? 1
                    : maxDepth + 1 - rowIndex;

                return (
                  <th
                    key={colIndex}
                    colSpan={colSpan}
                    rowSpan={rowSpan}
                    style={{ width: `${columnWidths[rowIndex][colIndex]}px` }}
                  >
                    {
                      col.sortable
                        ? <button 
                            onClick={() => onSortByChange({ column: col ?? null})}
                            className="sortable-header"
                          >
                            {col.label} {sortBy?.column === col ? (sortBy?.direction === 'asc' ? '▲' : '▼') : ''}
                          </button>
                        : col.label
                    }

                    <div
                      className="resizer"
                      onMouseDown={startResizing(rowIndex, colIndex)} />
                  </th>
                );
              })
            }
          </tr>
        ))
      }
    </thead>
  );

}

export default Head;