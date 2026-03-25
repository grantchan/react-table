
import Table from './components/Table/Table';
import { UserRow, Assignment, AssignmentRow } from './components/Table/Row';
import type { Column } from './components/Table/Column';

import './App.css';
import { useState } from 'react';

function App() {

  const sorting = new Assignment(1001, 'sorting', new Date('2026-02-01').toLocaleString());
  const searching = new Assignment(1002, 'searching', new Date('2026-02-28').toLocaleString());

  const users: UserRow[] = [
    new UserRow(1, "Alice", "Rose", "Williams", 28, 1, "alice@example.com",
      [
        new AssignmentRow(sorting, 80), new AssignmentRow(searching, 82)
      ]),
    new UserRow(2, "Bob", "Lee", "Johnson", 34, 2, "bob@example.com", 
      [
        new AssignmentRow(sorting, 76), new AssignmentRow(searching, 84)
      ]),
    new UserRow(3, "Charlie", "Jane", "Anderson", 25, 2, "charlie@example.com", 
      [
        new AssignmentRow(sorting, 88)
      ]),
    new UserRow(4, "David", "Max", "Harris", 50, 1, "david@example.com",
      [
        new AssignmentRow(searching, 78)
      ]),
    new UserRow(5, "Evelyn", "Marie", "Clark", 41, 2, "evelyn@example.com",
      [
        new AssignmentRow(searching, 74)
      ])
  ];

  const userIdColumn: Column<UserRow> = {
    label: "ID", key: 'id', hidden: false, width: 50, sortable: true, groupable: false
  };

  const firstNameColumn: Column<UserRow> = {
    label: "First", key: "firstName", hidden: false, width: 200, sortable: true, groupable: false
  };

  const middleNameColumn: Column<UserRow> = {
    label: "Middle", key: "middleName", hidden: false, width: 100, sortable: true, groupable: false
  };

  const lastNameColumn: Column<UserRow> = {
    label: "Last", key: "lastName", hidden: false, width: 100, sortable: true, groupable: false
  };

  const nameColumn: Column<UserRow> = { label: "Name",
      children: [firstNameColumn, middleNameColumn, lastNameColumn]
    };

  const ageColumn: Column<UserRow> = {
    label: "Age", key: 'age', hidden: false, width: 60, sortable: true, groupable: false
  };

  const gradeColumn: Column<UserRow> = {
    label: "Grade", key: 'grade', hidden: true, width: 80, sortable: false, groupable: true
  };

  const emailColumn: Column<UserRow> = {
    label: "Email", key: 'email', hidden: false, width: 250, sortable: false, groupable: false
  };


  const [columns, setColumns] = useState<Column<UserRow>[]>([
    userIdColumn, nameColumn, gradeColumn, ageColumn, emailColumn
  ]);

  return (
    <>
    <button onClick={() => {
      setColumns(prev =>
        prev.map(col =>
          col.key === 'grade' ? {...col, hidden: !col.hidden} : col
        )
      )
    }}>hide/unhide</button>
    <Table data={users} columns={columns} groupby={'grade'}></Table>
    </>
  )
}

export default App
