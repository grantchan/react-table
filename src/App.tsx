
import Table from './components/Table/Table';

import './App.css';
import type { User } from './components/Table/UserRow';
import UserRow from './components/Table/UserRow';
import type { Column } from './components/Table/Column';

function App() {

  const users: User[] = [
    {
      id: 1, firstName: "Alice", middleName: "Rose", lastName: "Williams", grade: 1, age: 28, email: "alice@example.com",
      assignments: [
        {id: 1001, name: 'Sorting', due: new Date('2026-02-01').toLocaleString(), score: 80},
        {id: 1002, name: 'Searching', due: new Date('2026-02-28').toLocaleString(), score: 82}
      ]
    },
    {
      id: 2, firstName: "Bob", middleName: "Lee", lastName: "Johnson", grade: 2, age: 34, email: "bob@example.com",
      assignments: [
        {id: 1001, name: 'Sorting', due: new Date('2026-02-01').toLocaleString(), score: 76},
        {id: 1002, name: 'Searching', due: new Date('2026-02-28').toLocaleString(), score: 84}
      ]
    },
    {
      id: 3, firstName: "Charlie", middleName: "Jane", lastName: "Anderson", grade: 2, age: 25, email: "charlie@example.com",
      assignments: [
        {id: 1001, name: 'Sorting', due: new Date('2026-02-01').toLocaleString(), score: 88}
      ]
    },
    {
      id: 4, firstName: "David", middleName: "Max", lastName: "Harris", grade: 1, age: 50, email: "david@example.com",
      assignments: [
        {id: 1002, name: 'Searching', due: new Date('2026-02-28').toLocaleString(), score: 78}
      ]
    },
    {
      id: 5, firstName: "Evelyn", middleName: "Marie", lastName: "Clark", grade: 2, age: 41, email: "evelyn@example.com",
      assignments: [
        {id: 1002, name: 'Searching', due: new Date('2026-02-28').toLocaleString(), score: 74}
      ]
    }
  ];

  const columns: Column<User, Exclude<keyof User, "assignments">>[] = [
    { label: "ID", key: "id", hidden: false, width: 50, sortable: true, groupable: false },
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

  return (
    <Table data={users} Row={UserRow} columns={columns} />
  )
}

export default App
