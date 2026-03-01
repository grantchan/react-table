
import React from 'react';
import type { Column } from './types';

function Body<T>({ columns, data, groupby }: {
  columns: Column<T>[];
  data: T[];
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

  const groupedData = groupby
    ? data.reduce((acc: { [key: string]: T[]}, item: T) => {
        const groupValue = String(item[groupby]);
        if (!acc[groupValue]) {
          acc[groupValue] = [];
        }
        acc[groupValue].push(item);

        return acc;
      }, {})
    : { [String('')]: data };

  return (
    <tbody>
      {
        Object.keys(groupedData).map((groupValue, groupIndex) => {
          const groupRows = groupedData[groupValue];

          return (
            <React.Fragment key={groupIndex}>
              {
                (groupby && <tr>
                  <td colSpan={leafColumns.length} style={{ backgroundColor: '#f4f4f4' }}>
                    Grade: {groupValue}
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