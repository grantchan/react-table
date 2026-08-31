import type { Column } from "./Column";

function Cell<
  T extends {id: number}
> ({
  data,
  setData,
  column
}: {
  data: T;
  setData?: React.Dispatch<React.SetStateAction<T>>
  column: Column<T, any>
}) {
  let content;
  
  if (column.render) {
    content = column.render(data, setData);
  } else {
    const text = data[column.key as keyof T]

    content =  text ? String(text) : '';
  }

  return <td className={column.class}>
    { content }
  </td>
}

export default Cell;