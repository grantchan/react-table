import type { Column } from "../../../components/Table/Column";
import type { Class } from "../types/Class";

import "./ClassRow.css";

function ClassRow({data, columns} : {
  data: Class;
  columns: Column<Class, keyof Class>[]
}) {
  return (
    <tr className="class-row">
      {
        columns
          .filter(column => column.colSpan && column.colSpan > 0)
          .map((column, i) => 
              <td key={i} colSpan={column.colSpan}>
                {(column.key && data[column.key]) ? data[column.key] : null}
              </td>
            )
      }
    </tr>
  )
}

export default ClassRow;