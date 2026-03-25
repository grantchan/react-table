
import { type JSX } from 'react';
import { type Column } from './Column';
import type { Row } from './Row';

function Body<T extends Row<T>>({ columns, data, sortby, groupby }: {
  columns: Column<T>[];
  data: T[];
  sortby?: {
    column: keyof T | null;
    direction?: 'asc' | 'desc';
  };
  groupby?: keyof T;
}) {
  const columnRows: Column<T>[] = [];

  function buildColumnRows(columns: Column<T>[]) {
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
      const valA = a[column];
      const valB = b[column];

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
    const groupColumn = columns.find(column => column.key === groupby);

    if (groupColumn?.groupable) {
      groupedData = groupedData[""].reduce((acc, item) => {
        const groupValue = String(item[groupby]);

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
      <>
        {
          Object.keys(groupedData).map((groupValue, groupIndex) => {
            const groupRows = groupedData[groupValue];

            return (
              <tbody key={groupIndex}>
                {
                  groupValue !== '' && (<tr className='group-row'>
                    <td colSpan={999}>
                      {String(groupby)}: {groupValue}
                    </td>
                  </tr>)
                }
                {
                  groupRows.map(row => row.render(columnRows))
                }
              </tbody>
            )
          })
        }
      </>
    );
  }

  return render(groupedData);
}

export default Body;