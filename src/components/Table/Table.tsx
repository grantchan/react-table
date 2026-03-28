import plusSvg from '../../assets/plus-square.svg';
import minusSvg from '../../assets/minus-square.svg';

import { useState } from 'react';

import type { Column } from './Column';

import Toolbar from './Toolbar'
import Head from './Head';
import Body from './Body';

import './Table.css';
import { UserRow, type Row } from './Row';

function Table<T extends Row>({ data, columns, setColumns, groupby }: {
  data: T[];
  columns: Column[];
  setColumns: React.Dispatch<React.SetStateAction<Column[]>>;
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

  const toggleColumn: Column = {
    label: '', key: 'toggle', hidden: false, width: 25, sortable: false, groupable: false,
    render: (id, row) => {
      if (!(row instanceof UserRow)) return <td key={id}></td>

      return (
        <td key={id}>
          <div className='flex-center'>
            { foldedIds.has(row.id)
                ? <img src={plusSvg} onClick={() => toggleFold(row.id)} />
                : <img src={minusSvg} onClick={() => toggleFold(row.id)} />}
          </div>
        </td>
      )
    }
  }

  return (
    <table>
      <Toolbar columns={columns} setColumns={setColumns} />
      <Head
        columns={[selectorColumn, toggleColumn, ...columns]}
        sortby={sortby}
        onSortbyChange={handleSortbyChange}
      />

      <Body
        columns={[selectorColumn, toggleColumn, ...columns]}
        data={data}
        sortby={sortby}
        groupby={groupby}
        selectedIds={selectedIds}
        toggleRows={toggleRows}
        foldedIds={foldedIds}
      />
    </table>
  );
}

export default Table;