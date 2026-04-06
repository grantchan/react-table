import { useMemo } from "react";
import type { Column } from "./Column";

function Row<
  T extends {id: number},
  K extends keyof T
>({
  data, columns
}: {
  data: T;
  columns: Column<T, K>[];
}) {
  const dataColumns = useMemo(() => {
    const result: Column<T, keyof T>[] = [];

    function dfs(columns: Column<T, keyof T>[]) {
      columns.forEach(column => {
        if (column.children && column.children.length > 0) {
          dfs(column.children);
        } else {
          result.push(column);
        }
      })
    }
    dfs(columns);

    return result;
  }, [columns]);

  return <tr>
    {
      dataColumns
        .filter(column => column.hidden === false)
        .map((column, i) => 
          column.render
            ? <td key={i}>{column.render(data)}</td>
            : <td key={i}>{String(data[column.key as keyof T])}</td>
        )
    }
  </tr>
}

export default Row;