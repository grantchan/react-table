
import Table from './components/Table/Table';
import { UserRow, Assignment, AssignmentRow } from './components/Table/Row';
import type { Column } from './components/Table/Column';

import './App.css';
import { useState } from 'react';

function App() {

  const sorting = new Assignment(1001, 'Sorting', new Date('2026-02-01').toLocaleString());
  const searching = new Assignment(1002, 'Searching', new Date('2026-02-28').toLocaleString());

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



  const userIdColumn: Column = {
    label: "ID", key: 'id', hidden: false, width: 50, sortable: true, groupable: false,
    render: (id, row) => (
      (row instanceof UserRow)
        ? <td className="text-align-center" key={id}>{row.id}</td>
        : <td key={id}></td>
    )
  };

  const firstNameColumn: Column = {
    label: "First", key: "firstName", hidden: false, width: 200, sortable: true, groupable: false,
    render: (id, row) => (row instanceof UserRow) ? <td key={id}>{row.firstName}</td> : <td key={id}></td>
  };

  const middleNameColumn: Column = {
    label: "Middle", key: "middleName", hidden: false, width: 100, sortable: true, groupable: false,
    render: (id, row) => (row instanceof UserRow) ? <td key={id}>{row.middleName}</td> : <td key={id}></td>
  };

  const lastNameColumn: Column = {
    label: "Last", key: "lastName", hidden: false, width: 100, sortable: true, groupable: false,
    render: (id, row) => (row instanceof UserRow) ? <td key={id}>{row.lastName}</td> : <td key={id}></td>
  };

  const nameColumn: Column = { label: "Name",
      children: [firstNameColumn, middleNameColumn, lastNameColumn],
      render: (id, _row) => <td key={id}></td>
    };

  const ageColumn: Column = {
    label: "Age", key: 'age', hidden: false, width: 60, sortable: true, groupable: false,
    render: (id, row) => (row instanceof UserRow) ? <td key={id}>{row.age}</td> : <td key={id}></td>
  };

  const gradeColumn: Column = {
    label: "Grade", key: 'grade', hidden: true, width: 80, sortable: false, groupable: true,
    render: (id, row) => (row instanceof UserRow) ? <td key={id}>{row.grade}</td> : <td key={id}></td>
  };

  const emailColumn: Column = {
    label: "Email", key: 'email', hidden: false, width: 200, sortable: false, groupable: false,
    render: (id, row) => (row instanceof UserRow) ? <td key={id}>{row.email}</td> : <td key={id}></td>
  };


  const [columns, setColumns] = useState<Column[]>([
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
    <Table data={users} columns={columns} groupby={gradeColumn}></Table>
    </>
  )
}

export default App
