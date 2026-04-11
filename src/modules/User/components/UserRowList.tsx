import React from "react";
import type { Column } from "../../../components/Table/Column";
import type { User } from "../types/User";
import UserRow from "./UserRow";
import UserGroupRow from "./UserGroupRow";
import { useGroupContext } from "../../../components/Table/contexts/GroupContext";

function UserRowList({
  groupedData,
  columns,
  RowComponent = UserRow
}: {
  groupedData: Record<string, User[]>;
  columns: Column<User, Exclude<keyof User, "assignments">>[];
  RowComponent?: React.ComponentType<{data: User, columns: Column<User, Exclude<keyof User, "assignments">>[]}>;
}) {
  const {groupBy} = useGroupContext();
  
  return <React.Fragment>
      {
        Object.keys(groupedData).map((groupValue, i) => {
          const groupRows = groupedData[groupValue];

          return <tbody key={i}>
            {
              (groupBy && groupBy.groupable) && (
                <UserGroupRow
                  value={groupValue}
                  data={groupRows}
                />
              )
            }
            {
              groupRows.map(row =>
                <RowComponent key={row.id} data={row} columns={columns} />
              )
            }
          </tbody>
        })
      }
    </React.Fragment>
}

export default UserRowList;