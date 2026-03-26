import { useState } from 'react';

import type { Column } from './Column';

import Head from './Head';
import Body from './Body';

import './Table.css';
import type { Row } from './Row';

function Table<T extends Row>({ data, columns, groupby }: {
  data: T[];
  columns: Column[];
  groupby?: Column;
}) {
  const [sortby, setSortby] = useState<{
    column: Column | null,
    direction: 'asc' | 'desc'
  }> ({
    column: null,
    direction: 'asc'
  });

  function handleSortbyChange(newSortby: { column: Column | null }) {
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

  const [selectedIds, setSelectedIds] = useState<Set<number>> (new Set());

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

  function toggleRows(rowIds: number[]) {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      const allSelected = rowIds.every(id => selectedIds.has(id));

      rowIds.forEach(id => {
        if (allSelected) {
          newSet.delete(id);
        } else {
          newSet.add(id);
        }        
      });
      return newSet;
    })
  }

  const selectorColumn: Column = {
    label: '', key: 'selector', hidden: false, width: 25, sortable: false, groupable: false,
    render: (id, row) => 
      <td key={id}>
        <div className='flex-center'>
          <input
            type="checkbox"
            checked={selectedIds.has(row.id)}
            onChange={() => toggleRow(row.id)}
          />
        </div>
      </td>
  }

  return (
    <table>
      <Head
        columns={[selectorColumn, ...columns]}
        sortby={sortby}
        onSortbyChange={handleSortbyChange}
      />

      <Body
        columns={[selectorColumn, ...columns]}
        data={data}
        sortby={sortby}
        groupby={groupby}
        selectedIds={selectedIds}
        toggleRows={toggleRows}
      />
    </table>
  );
}

export default Table;