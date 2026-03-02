
import { useState } from 'react';

import type { Column } from './types';

function Head<T>({ columns, sortby, onSortbyChange }: {
  columns: Column<T>[];
  sortby?: {
    column: keyof T | null;
    direction?: 'asc' | 'desc';
  };
  onSortbyChange?: (newSortby: { column: keyof T | null }) => void
}) {
  
  // Count the leaves (non-hidden columns without children) of a given column
  function countLeaves<T>(col: Column<T>): number {
    if (!col.children || col.children.length === 0) return 1;

    return col.children.filter(col => !col.hidden)
      .reduce((sum, child) => sum + countLeaves(child), 0);
  }

  // Table header rows and initial column widths.
  const rows: Column<T>[][] = [];
  const initalWidths: number[][] = [];

  let maxDepth = 0;

  function traverse(columns: Column<T>[], depth: number) {
    maxDepth = Math.max(maxDepth, depth);

    rows[depth] = rows[depth] || [];
    initalWidths[depth] = initalWidths[depth] || [];

    columns.filter(column => !column.hidden)
      .forEach(column => {
        rows[depth].push(column);
        initalWidths[depth].push(column.width || 100); // default width if undefined

        if (column.children && column.children.length > 0) {
          traverse(column.children, depth + 1);
        }
      });
  }
  traverse(columns, 0);


  const [columnWidths, setColumnWidths] = useState(initalWidths);

  // handle column resize
  const startResizing =
    (rowIndex: number, colIndex: number) =>
      (e: React.MouseEvent<HTMLDivElement>) => {
        const startX = e.clientX;
        const startWidth = columnWidths[rowIndex][colIndex];

        const onMouseMove = (event: MouseEvent) => {
          const newWidth = startWidth + (event.clientX - startX);

          setColumnWidths((prevWidths) => {
            const newWidths = [...prevWidths];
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

  return (
    <thead>
      {
        // Render each header row
        rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {
              row.map((col, colIndex) => {
                const colSpan = countLeaves(col);
                const rowSpan =
                  (col.children && col.children.length > 0)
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
                            onClick={() => onSortbyChange?.({ column: col.key ?? null})}
                            className="sortable-header"
                          >
                            {col.label} {sortby?.column === col.key ? (sortby?.direction === 'asc' ? '▲' : '▼') : ''}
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