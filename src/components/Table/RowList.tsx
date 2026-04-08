import React from "react";
import type { Column } from "./Column";
import Row from "./Row";

function RowList<
  T extends {id: number},
  K extends keyof T
> ({
  groupedData,
  columns,
  RowComponent = Row
}: {
  groupedData: Record<string, T[]>;
  columns: Column<T, K>[];
  RowComponent?: React.ComponentType<{data: T, columns: Column<T, K>[]}>;
}) {
  return <React.Fragment>
    {
      Object.keys(groupedData).map((groupValue, i) => {
        const groupRows = groupedData[groupValue];

        return <tbody key={i}>
          {
            groupRows.map(row =>
              <RowComponent key={row.id} data={row} columns={columns} />
            )
          }
        </tbody>
      })
    }
  </React.Fragment>
}

export default RowList;