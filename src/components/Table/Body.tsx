import React, { useEffect } from 'react';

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
  RowListComponent = RowList,
  RowComponent = Row
}: {
  RowListComponent?: React.ComponentType<{
    groupedData: Record<string, T[]>,
    RowComponent: React.ComponentType<{data: T, columns: Column<T, K>[]}>
  }>
    RowComponent?: React.ComponentType<{
      data: T,
      columns: Column<T, K>[]
    }>;
}) {

  const {data, params, setParams, endpoint} = useDataContext();
  const {sortBy, sortFn} = useSortContext();

  let groupedData: Record<string, T[]> = { "": data as T[] };

  useEffect(() => {
    if (sortBy.column) {
      if (sortBy.column.dbColumn) {
        const sortParam =
          sortBy.direction === 'asc'
            ? sortBy.column.dbColumn
            : '-' + sortBy.column.dbColumn;

        if (endpoint && params?.get('sort') !== sortParam) {
          setParams(prev => {
            const newParams = new URLSearchParams(prev);
            newParams.set('sort', sortParam);

            return newParams;
          });
        }
      }
    }
  }, [sortBy])

  const {groupBy, direction} = useGroupContext();

  useEffect(() => {
    let groupParam = groupBy?.dbColumn;
    
    if (groupParam && direction === 'desc') {
      groupParam = `-${groupParam}`;
    }

    if (endpoint && params?.get('group') !== groupParam) {
      setParams(prev => {
        const newParams = new URLSearchParams(prev);
        if (groupParam) {
          newParams.set('group', groupParam);
        } else {
          newParams.delete('group');
        }

        return newParams;
      });
    }
  }, [groupBy, direction]);

  if (!endpoint) {
    let sortedData = [...data] as T[];
    sortedData.sort((a, b) => sortFn(a, b));

    groupedData = {"": sortedData};
  }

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
    <RowListComponent groupedData={groupedData} RowComponent={RowComponent} />
  );
}

export default Body;