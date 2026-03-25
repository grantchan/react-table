import { useState } from 'react';

import type { Column } from './Column';

import Head from './Head';
import Body from './Body';

import './Table.css';
import type { Row } from './Row';

function Table<T extends Row<T>>({ data, columns, groupby }: {
  data: T[];
  columns: Column<T>[];
  groupby?: keyof T;
}) {
  const [sortby, setSortby] = useState<{
    column: keyof T | null,
    direction: 'asc' | 'desc'
  }> ({
    column: null,
    direction: 'asc'
  });

  function handleSortbyChange(newSortby: { column: keyof T | null }) {
    setSortby((prev) => {
      if (prev.column === newSortby.column) {
        return {
          column: prev.column,
          direction: prev.direction === 'asc' ? 'desc' : 'asc'
        };
      }
      return {
        column: newSortby.column,
        direction: 'asc'
      };
    });
  }

  return (
    <table>
      <Head
        columns={columns}
        sortby={sortby}
        onSortbyChange={handleSortbyChange}
      />

      <Body
        columns={columns}
        data={data}
        sortby={sortby}
        groupby={groupby}
      />
    </table>
  );
}

export default Table;