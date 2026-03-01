
import { useState } from 'react';

import type { Column } from './types';
import { countLeaves } from './utils';

function Head<T>({ columns }: {
  columns: Column<T>[];
}) {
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
        initalWidths[depth].push(column.width || 100);

        if (column.children && column.children.length > 0) {
          traverse(column.children, depth + 1);
        }
      });
  }
  traverse(columns, 0);

  const [columnWidths, setColumnWidths] = useState(
    initalWidths
  );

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
            }
            );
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
        rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {
              row.map((col, colIndex) => {
                const colSpan =
                  (col.children && col.children.length > 0)
                    ? countLeaves(col)
                    : 1;

                const rowSpan =
                  (col.children && col.children.length > 0)
                    ? 1
                    : maxDepth + 1 - rowIndex;

                return (
                  <th
                    key={colIndex}
                    colSpan={colSpan}
                    rowSpan={rowSpan}
                    style={{ width: `${columnWidths[rowIndex][colIndex]}px`}}
                  >
                    {col.label}

                    {/* Resizable handle */}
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