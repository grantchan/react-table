import React from 'react';

import type { Column } from './Column';

import GroupRow from './GroupRow';

function Body <
  T extends {id: number},
  K extends keyof T
> ({
   data,
   columns,
   Row,
   sortBy,
   groupBy,
   selectedIds,
   setSelectedIds,
   foldedIds
  }: {
    data: T[];
    columns: Column<T, K>[];
    Row: React.ComponentType<{data: T, columns: Column<T, K>[], foldedIds: Set<number>}>;
    sortBy?: {
      column: Column<T, K> | null;
      direction?: 'asc' | 'desc';
    };
    groupBy?: Column<T, K>;
    selectedIds: Set<number>;
    setSelectedIds: React.Dispatch<React.SetStateAction<Set<number>>>;
    foldedIds: Set<number>;
  }) {

  // sort data
  let sortedData = [...data];

  if (sortBy?.column) {
    const { column, direction = 'asc' } = sortBy;

    sortedData.sort((a, b) => {
      if (!column.key) return 0;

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

  if (groupBy) {
    if (groupBy.groupable) {
      groupedData = groupedData[""].reduce((acc, item) => {
        const groupValue = String(item[groupBy.key as K]);

        if (!acc[groupValue]) {
          acc[groupValue] = [];
        }

        acc[groupValue].push(item);
        return acc;
      }, {} as Record<string, T[]>);
    }
  }

  return (
    <React.Fragment>
      {
        Object.keys(groupedData).map((groupValue, i) => {
          const groupRows = groupedData[groupValue];

          return <tbody key={i}>
            {
              (groupBy && groupBy.groupable) && (
                <GroupRow
                  groupLabel={groupBy.label}
                  groupValue={groupValue}
                  rowIds={groupRows.map(row => row.id)}
                  selectedIds={selectedIds}
                  setSelectedIds={setSelectedIds}
                />
              )
            }
            {
              groupRows.map(row =>
                  <Row key={row.id} data={row} columns={columns} foldedIds={foldedIds} />
                )
            }
          </tbody>
        })
      }
    </React.Fragment>
  );

}

export default Body;