import React from 'react';

import type { Column } from './Column';
import RowList from './RowList';
import Row from './Row';
import { useSortContext } from './contexts/SortContext';
import { useGroupContext } from './contexts/GroupContext';
import { useDataContext } from './contexts/DataContext';

function Body <
  T extends {id: number},
  K extends keyof T
> ({
  columns,
  RowListComponent = RowList,
  RowComponent = Row
}: {
  columns: Column<T, K>[];
  RowListComponent?: React.ComponentType<{
    groupedData: Record<string, T[]>,
    columns: Column<T, K>[],
    RowComponent: React.ComponentType<{data: T, columns: Column<T, K>[]}>
  }>
    RowComponent?: React.ComponentType<{
      data: T,
      columns: Column<T, K>[]
    }>;
}) {

  const {data} = useDataContext();
  const {sortBy} = useSortContext();

  // sort data
  let sortedData = [...data] as T[];
  if (sortBy?.column) {
    const { column, direction = 'asc' } = sortBy;

    let sortFn = column.sortFn;
    if (sortFn) {
      sortedData.sort((a, b) => sortFn(a, b, direction));
    } else {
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
  }

  // group data
  let groupedData: Record<string, T[]> = { "": sortedData };

  const {groupBy} = useGroupContext();

  if (groupBy && groupBy.groupable) {
    groupedData = groupedData[""].reduce((acc, item) => {
      const groupValue = String(item[groupBy.key as keyof T]);

      if (!acc[groupValue]) {
        acc[groupValue] = [];
      }

      acc[groupValue].push(item);
      return acc;
    }, {} as Record<string, T[]>);
  }

  return (
    <RowListComponent groupedData={groupedData} columns={columns} RowComponent={RowComponent} />
  );
}

export default Body;