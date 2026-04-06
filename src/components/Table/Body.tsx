import React from 'react';

import type { Column } from './Column';
import RowList from './RowList';
import Row from './Row';

function Body <
  T extends {id: number},
  K extends keyof T
> ({
   data,
   columns,
   RowListComponent = RowList,
   RowComponent = Row
  }: {
    data: T[];
    columns: Column<T, K>[];
    RowListComponent?: React.ComponentType<{
      data: T[],
      columns: Column<T, K>[],
      RowComponent: React.ComponentType<{data: T, columns: Column<T, K>[]}>
    }>
    RowComponent?: React.ComponentType<{
      data: T,
      columns: Column<T, K>[]
    }>;
  }) {

  return (
      <RowListComponent data={data} columns={columns} RowComponent={RowComponent} />
  );
}

export default Body;