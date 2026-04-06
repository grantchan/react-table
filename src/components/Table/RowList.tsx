import type { Column } from "./Column";
import Row from "./Row";

function RowList<
  T extends {id: number},
  K extends keyof T
> ({
  data,
  columns,
  RowComponent = Row
}: {
  data: T[];
  columns: Column<T, K>[];
  RowComponent?: React.ComponentType<{data: T, columns: Column<T, K>[]}>;
}) {
  return data.map((row, i) => <RowComponent key={i} data={row} columns={columns} />)
}

export default RowList;