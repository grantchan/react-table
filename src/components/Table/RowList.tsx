import React from "react";
import type { Column } from "./Column";
import Row from "./Row";
import { useColumnContext } from "./contexts/ColumnContext";

function RowList<
  T extends {id: number},
  K extends keyof T
> ({
  groupedData,
  RowComponent = Row
}: {
  groupedData: Record<string, T[]>;
  RowComponent?: React.ComponentType<{data: T, columns: Column<T, K>[]}>;
}) {
  const {columns} = useColumnContext();
  
  return <React.Fragment>
    {
      Object.keys(groupedData).map((groupValue, i) => {
        const groupRows = groupedData[groupValue];

        return <tbody key={i}>
          {
            groupRows.map((row, rn) =>
              <RowComponent key={rn} data={row} columns={columns} />
            )
          }
        </tbody>
      })
    }
  </React.Fragment>
}

export default RowList;