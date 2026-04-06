import type { Column } from "../../../components/Table/Column";
import type { Assignment } from "../types/Assignment";

function AssignmentRow({data, columns} : {
  data: Assignment;
  columns: Column<Assignment, keyof Assignment>[]
}) {
  return (
    <tr className="assignment-row">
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

export default AssignmentRow;