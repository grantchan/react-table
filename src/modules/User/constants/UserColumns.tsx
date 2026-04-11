import type { Column } from "../../../components/Table/Column";
import type { User } from "../types/User";
import { useTableContext } from "../contexts/UserTableContext";

const selectColumn: Column<User, any> = {
  label: '', key: 'select', class: "text-align-center", hidden: false, width: 23, sortable: false, groupable: false,
  render: (row: User) => {
    const {selected, toggleSelect} = useTableContext();

    return <input
      type="checkbox"
      checked={selected.has(row.id)}
      onChange={() => toggleSelect(row.id)}
    />
  }
}

const foldColumn: Column<User, any> = {
  label: '', key: 'fold', class: "text-align-center", hidden: false, width: 23, sortable: false, groupable: false,
  render: (row: User) => {
    const {folded, toggleFold} = useTableContext();

    return <button onClick={() => toggleFold(row.id)}>{folded.has(row.id) ? '⊞' : '⊟'}</button>
  }
}

export const userColumns: Column<User, Exclude<keyof User, "assignments">>[] = [
  selectColumn, foldColumn,
  { label: "ID", key: "id", hidden: false, width: 50, sortable: true,
    sortFn: (a, b, direction) => {
      const result = String(a.id).localeCompare(String(b.id));
      return direction === 'asc' ? result : -result;
    },
    groupable: false },
  {
    label: "Name", hidden: false, children: [
      { label: "First", key: "firstName", hidden: false, width: 200, sortable: true, groupable: false },
      { label: "Middle", key: "middleName", hidden: false, width: 100, sortable: true, groupable: false },
      { label: "Last", key: "lastName", hidden: false, width: 200, sortable: true, groupable: false }
    ]
  },
  { label: "Grade", key: "grade", hidden: true, width: 80, sortable: false, groupable: true },
  { label: "Age", key: "age", hidden: false, sortable: true, groupable: false },
  { label: "Email", key: "email", hidden: false, width: 220, sortable: false, groupable: false }
];





