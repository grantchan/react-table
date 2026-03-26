
import React, { type JSX } from 'react';
import { type Column } from './Column';
import { type Row } from './Row';
import { GroupRow } from './GroupRow';

function Body<T extends Row>({ columns, data, sortby, groupby, selectedIds, toggleRows }: {
  columns: Column[];
  data: T[];
  sortby?: {
    column: Column | null;
    direction?: 'asc' | 'desc';
  };
  groupby?: Column;
  selectedIds: Set<number>;
  toggleRows: (rowIds: number[]) => void;
}) {
  const columnRows: Column[] = [];

  function buildColumnRows(columns: Column[]) {
    columns
      .forEach(column => {
        if (column.key) {
          columnRows.push(column);
        }

        if (column.children && column.children.length > 0) {
          buildColumnRows(column.children);
        }
      });
  }
  buildColumnRows(columns);


  // sort data
  let sortedData = [...data];

  if (sortby?.column) {
    const { column, direction = 'asc' } = sortby;

    sortedData.sort((a, b) => {
      const valA = a[column.key as keyof T];
      const valB = b[column.key as keyof T];

      // Handle null / undefined
      if (valA == null && valB == null) return 0;
      if (valA == null) return 1;
      if (valB == null) return -1;

      // String comparison
      if (typeof valA === 'string' && typeof valB === 'string') {
        const result = valA.localeCompare(valB, undefined, { sensitivity: 'base' });
        return direction === 'asc' ? result : -result;
      }

      // Number comparison
      if (typeof valA === 'number' && typeof valB === 'number') {
        return direction === 'asc'
          ? valA - valB
          : valB - valA;
      }

      return 0;
    });
  }


  // group data
  let groupedData: Record<string, T[]> = { "": sortedData };

  if (groupby) {
    const groupColumn = columns.find(column => column.key === groupby.key);

    if (groupColumn?.groupable) {
      groupedData = groupedData[""].reduce((acc, item) => {
        const groupValue = String(item[groupby.key as keyof T]);

        if (!acc[groupValue]) {
          acc[groupValue] = [];
        }

        acc[groupValue].push(item);
        return acc;
      }, {} as Record<string, T[]>);
    }
  }

  function render(groupedData: Record<string, T[]>): JSX.Element {
    return (
      <React.Fragment>
        {
          Object.keys(groupedData).map((groupValue, groupIndex) => {
            const groupRows = groupedData[groupValue];

            const groupHead = groupby
              ? new GroupRow(
                  groupIndex,
                  groupby.label,
                  groupValue,
                  groupRows.map(row => row.id),
                  selectedIds,
                  toggleRows
                )
              : null;

            return (
              <tbody key={groupIndex}>
                {
                  groupHead && groupHead.render(columnRows)
                }
                {
                  groupRows.map(row => row.render(columnRows))
                }
              </tbody>
            )
          })
        }
      </React.Fragment>
    );
  }

  return render(groupedData);
}

export default Body;