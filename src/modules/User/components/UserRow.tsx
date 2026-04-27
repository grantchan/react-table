import { useMemo } from "react";

import type { Column } from "../../../components/Table/Column";
import type { User } from "../types/User";

import type { Class } from "../types/Class";
import ClassRow from "./ClassRow";
import { useTableContext } from "../contexts/UserTableContext";
import Cell from "../../../components/Table/Cell";

import "./UserRow.css";

function UserRow({
  data,
  columns
}: {
  data: User;
  columns: Column<User, Exclude<keyof User, "classes">>[];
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

  const classColumns: Column<Class, any>[] = [
    { label: "", key: 'select' },
    { label: "", key: 'fold' },
    { label: "ID", key: 'id' },
    { label: "Class Name", key: 'name' },
    { label: "Due Date", key: 'due' },
    { label: "Score", key: 'score' }
  ];

  const columnMap: Map<string, Column<User, keyof User>> = new Map();
  dataColumns
    .filter(column => column.hidden == false)
    .forEach(column => columnMap.set(column.key ?? '', column));


  classColumns[0].colSpan = columnMap.get('select') ? 1 : 0;
  classColumns[1].colSpan = columnMap.get('fold') ? 1 : 0;
  classColumns[2].colSpan = columnMap.get('id') ? 1 : 0;

  classColumns[3].colSpan = 0;
  if (columnMap.get('firstName')) classColumns[3].colSpan++;
  if (columnMap.get('middleName')) classColumns[3].colSpan++;
  
  classColumns[4].colSpan = columnMap.get('lastName') ? 1 : 0;

  classColumns[5].colSpan = 0;
  if (columnMap.get('grade'))  classColumns[5].colSpan++;
  if (columnMap.get('age')) classColumns[5].colSpan++;
  if (columnMap.get('email')) classColumns[5].colSpan++;

  const ctx = useTableContext();

  return (
    <>
      <tr className="user-row">
        {
          dataColumns
            .filter(column => column.hidden === false)
            .map((column, i) => <Cell key={i} data={data} column={column} />)
        }
      </tr>
      {
        !ctx.folded.has(data.id) && <tr className="class-header">
          {
            classColumns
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
        !ctx.folded.has(data.id) && data.classes?.map((cls, i) =>
              <ClassRow key={i} data={cls} columns={classColumns}/>)
      }
    </>
  )
}

export default UserRow;