import { useState } from 'react';

import type { Column } from './Column';

import Toolbar from './Toolbar'
import Head from './Head';
import Body from './Body';
import Foot from './Foot';

import './Table.css';

function Table <
  T extends {id: number},
  K extends keyof T
> ({
   data,
   Row,
   columns
  }: {
    data: T[];
    Row: React.ComponentType<{data: T, columns: Column<T, K>[], foldedIds: Set<number>}>;
    columns: Column<T, K>[];
  }) {
  const [dataColumns, setDataColumns] = useState<Column<T, K>[]>(columns);

  const [sortBy, setSortBy] = useState<{
    column: Column<T, K> | null,
    direction: 'asc' | 'desc'
  }> ({
    column: null,
    direction: 'asc'
  });

  function handleSortbyChange(newSortBy: { column: Column<T, K> | null }) {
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

  const [selectedIds, setSelectedIds] = useState<Set<number>> (new Set<number>());

  function toggleRow(id: number) {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  }

  const selectColumn: Column<T, any> = {
    label: '', key: 'select', hidden: false, width: 23, sortable: false, groupable: false,
    render: (row: T) =>
      <input
        type="checkbox"
        checked={selectedIds.has(row.id)}
        onChange={() => toggleRow(row.id)}
      />
  }

  const [foldedIds, setFoldedIds] = useState<Set<number>>(new Set<number>())

  function toggleFold(id: number) {
    setFoldedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  }

  const foldColumn: Column<any, any> = {
    label: '', key: 'fold', hidden: false, width: 23, sortable: false, groupable: false,
    render: (row: T) => 
      foldedIds.has(row.id)
          ? <button onClick={() => toggleFold(row.id)}>&#8862;</button>
          : <button onClick={() => toggleFold(row.id)}>&#8863;</button>
  }

  return (
    <table>
      <Toolbar columns={dataColumns} setColumns={setDataColumns} />
      <Head
        columns={[selectColumn, foldColumn, ...dataColumns]}
        sortBy={sortBy}
        onSortByChange={handleSortbyChange}
      />

      <Body
        data={data}
        columns={[selectColumn, foldColumn, ...dataColumns]}
        Row={Row}
        sortBy={sortBy}
        groupBy={columns[2]}
        selectedIds={selectedIds}
        setSelectedIds={setSelectedIds}
        foldedIds={foldedIds}
      />

      <Foot
        numOfSelectedRows={selectedIds.size}
        numOfTotalRows={data.length}
      />
    </table>
  );
}

export default Table;