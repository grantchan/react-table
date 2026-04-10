import type { Column } from "./Column";

function Cell<
  T extends {id: number}
> ({
  data,
  column
}: {
  data: T;
  column: Column<T, any>
}) {
  return <td className={column.class}>
    {
      column.render
        ? column.render(data)
        : String(data[column.key as keyof T])
    }
  </td>
}

export default Cell;