
import React from 'react';
import type { Column } from './types';

function Body<T>({ columns, data, sortby, groupby }: {
  columns: Column<T>[];
  data: T[];
  sortby?: {
    column: keyof T | null;
    direction?: 'asc' | 'desc';
  };
  groupby?: keyof T;
}) {
  const leafColumns: Column<T>[] = [];

  function traverse(cols: Column<T>[], depth: number) {
    cols.filter(col => !col.hidden)
      .forEach(col => {
        if (col.children && col.children.length > 0) {
          traverse(col.children, depth + 1);
        } else {
          leafColumns.push(col);
        }
      });
  }
  traverse(columns, 0);

  // sort data
  let sortedData = data;
  if (sortby) {
    sortedData = data.sort((a, b) => {
      const key = sortby.column;
      if (key === null) return 0;
      
      if (sortby.direction === 'desc') {
        return b[key] > a[key] ? 1 : -1;
      }
      return a[key] > b[key] ? 1 : -1;
    })
  }

  // group data
  let groupedData: Record<string, T[]> = {"": sortedData};

  if (groupby) {
    const groupColumn = columns.find(column => column.key === groupby);

    if (groupColumn?.groupable) {
      groupedData = data.reduce((acc, item) => {
        const groupValue = String(item[groupby]);

        if (!acc[groupValue]) {
          acc[groupValue] = [];
        }

        acc[groupValue].push(item);
        return acc;
      }, {} as Record<string, T[]>);
    }
  }
  
  return (
    <tbody>
      {
        Object.keys(groupedData).map((groupValue, groupIndex) => {
          const groupRows = groupedData[groupValue];

          return (
            <React.Fragment key={groupIndex}>
              {
                (groupValue !== '' && <tr className='group-row'>
                  <td colSpan={leafColumns.length}>
                    {String(groupby)}: {groupValue}
                  </td>
                </tr>)
              }
              {
                groupRows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {
                      leafColumns.map((col, colIndex) => (
                        <td key={colIndex}>
                          {col.key ? String(row[col.key]) : ''}
                        </td>
                      ))
                    }
                  </tr>
                ))
              }
            </React.Fragment>
          );
        })
      }
    </tbody>
  );
}

export default Body;