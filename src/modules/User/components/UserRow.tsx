import { useMemo } from "react";

import type { Column } from "../../../components/Table/Column";
import type { User } from "../types/User";

import type { Assignment } from "../types/Assignment";
import AssignmentRow from "./AssignmentRow";
import { useTableContext } from "../constants/UserTableContext";

function UserRow({
  data,
  columns
}: {
  data: User;
  columns: Column<User, Exclude<keyof User, "assignments">>[];
}) {

  const dataColumns = useMemo(() => {
    const result: Column<User, keyof User>[] = [];

    function dfs(columns: Column<User, keyof User>[]) {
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

  const assignmentColumns: Column<Assignment, any>[] = [
    { label: "", key: 'select' },
    { label: "", key: 'fold' },
    { label: "ID", key: 'id' },
    { label: "Assignment Name", key: 'name' },
    { label: "Due Date", key: 'due' },
    { label: "Score", key: 'score' }
  ];

  const columnMap: Map<string, Column<User, keyof User>> = new Map();
  dataColumns
    .filter(column => column.hidden == false)
    .forEach(column => columnMap.set(column.key ?? '', column));


  assignmentColumns[0].colSpan = columnMap.get('select') ? 1 : 0;
  assignmentColumns[1].colSpan = columnMap.get('fold') ? 1 : 0;
  assignmentColumns[2].colSpan = columnMap.get('id') ? 1 : 0;

  assignmentColumns[3].colSpan = 0;
  if (columnMap.get('firstName')) assignmentColumns[3].colSpan++;
  if (columnMap.get('middleName')) assignmentColumns[3].colSpan++;
  
  assignmentColumns[4].colSpan = columnMap.get('lastName') ? 1 : 0;

  assignmentColumns[5].colSpan = 0;
  if (columnMap.get('grade'))  assignmentColumns[5].colSpan++;
  if (columnMap.get('age')) assignmentColumns[5].colSpan++;
  if (columnMap.get('email')) assignmentColumns[5].colSpan++;

  const ctx = useTableContext();

  return (
    <>
      <tr className="user-row">
        {
          dataColumns
            .filter(column => column.hidden === false)
            .map((column, i) => 
                <td key={i}>
                  {
                    column.render? column.render(data)
                      : (column.key && data[column.key])
                        ? String(data[column.key])
                        : null
                  }
                </td>
              )
        }
      </tr>
      {
        !ctx.folded.has(data.id) && <tr className="assignment-header">
          {
            assignmentColumns
              .filter(column => column.colSpan && column.colSpan > 0)
              .map((column, i) =>
                  <td key={i} colSpan={column.colSpan}>
                    {column.label}
                  </td>
                )
          }
        </tr>
      }
      {
        !ctx.folded.has(data.id) && data.assignments?.map((assignment, i) =>
              <AssignmentRow key={i} data={assignment} columns={assignmentColumns}/>)
      }
    </>
  )
}

export default UserRow;