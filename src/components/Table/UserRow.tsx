import { useMemo } from "react";

import type { Column } from "./Column";

type Assignment = {
  readonly id: number;

  name: string;
  due: string;
  score: number;
}

export type User = {
  readonly id: number;

  firstName: string;
  middleName: string;
  lastName: string;
  grade: number;
  age: number;
  email: string;
  assignments?: Assignment[];
}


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

function UserRow({data, columns, foldedIds}: {
  data: User;
  columns: Column<User, Exclude<keyof User, "assignments">>[];
  foldedIds: Set<number>;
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
        !foldedIds.has(data.id) && <tr className="assignment-header">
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
        !foldedIds.has(data.id) && data.assignments?.map((assignment, i) =>
              <AssignmentRow key={i} data={assignment} columns={assignmentColumns}/>)
      }
    </>
  )
}

export default UserRow;