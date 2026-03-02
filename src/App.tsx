
import Table from './components/Table/Table';
import type { User, Column } from './components/Table/types';

import './App.css';

function App() {

  const users: User[] = [
    { id: 1, firstName: "Alice", lastName: "Williams", age: 28, grade: 1, email: "alice@example.com" },
    { id: 2, firstName: "Bob", lastName: "Johnson", age: 34, grade: 2, email: "bob@example.com" },
    { id: 3, firstName: "Charlie", lastName: "Anderson", age: 25, grade: 2, email: "charlie@example.com" },
    { id: 4, firstName: "David", lastName: "Harris", age: 50, grade: 1, email: "david@example.com" },
    { id: 5, firstName: "Evelyn", lastName: "Clark", age: 41, grade: 2, email: "evelyn@example.com" }
  ];

  const columns: Column<User>[] = [
    { label: "ID", key: 'id', hidden: false, width: 50, sortable: true, groupable: false },
    { label: "Name",
      children: [
        { label: "First", key: "firstName", hidden: false, width: 100, sortable: true, groupable: false },
        { label: "Last", key: "lastName", hidden: false, width: 100, sortable: true, groupable: false }
      ]
    },
    { label: "Age", key: 'age', hidden: false, width: 60, sortable: true, groupable: false },
    { label: "Grade", key: 'grade', hidden: true, width: 80, sortable: true, groupable: true },
    { label: "Email", key: 'email', hidden: false, width: 280, sortable: false, groupable: false }
  ]

  return (
    <Table data={users} columns={columns} groupby={'grade'}></Table>
  )
}

export default App
