import React from "react";
import type { Column } from "../../../components/Table/Column";
import type { User } from "../types/User";
import UserRow from "./UserRow";
import UserGroupRow from "./UserGroupRow";
import { useSortContext } from "../../../components/Table/SortContext";
import { useGroupContext } from "../../../components/Table/GroupContext";

function UserRowList({
  data,
  columns,
  RowComponent = UserRow
}: {
  data: User[];
  columns: Column<User, Exclude<keyof User, "assignments">>[];
  RowComponent?: React.ComponentType<{data: User, columns: Column<User, Exclude<keyof User, "assignments">>[]}>;
}) {
  const {sortBy} = useSortContext();

  // sort data
  let sortedData = [...data];
  if (sortBy?.column) {
    const { column, direction = 'asc' } = sortBy;

    sortedData.sort((a, b) => {
      if (!column.key) return 0;

      const valA = a[column.key as keyof User];
      const valB = b[column.key as keyof User];

      // Handle null / undefined
      if (valA == null && valB == null) return 0;
      if (valA == null) return 1;
      if (valB == null) return -1;

      // String comparison
      if (typeof valA === 'string' && typeof valB === 'string') {
        const result = valA.localeCompare(valB, undefined, { sensitivity: 'base' });
        return direction === 'asc' ? result : -result;
      }

      // Number comparison
      if (typeof valA === 'number' && typeof valB === 'number') {
        return direction === 'asc'
          ? valA - valB
          : valB - valA;
      }

      return 0;
    });
  }

  // group data
  let groupedData: Record<string, User[]> = { "": sortedData };

  const {groupBy} = useGroupContext();
  
  if (groupBy && groupBy.groupable) {
    groupedData = groupedData[""].reduce((acc, item) => {
      const groupValue = String(item[groupBy.key as keyof User]);

      if (!acc[groupValue]) {
        acc[groupValue] = [];
      }

      acc[groupValue].push(item);
      return acc;
    }, {} as Record<string, User[]>);
  }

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