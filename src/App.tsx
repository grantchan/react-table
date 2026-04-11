
import Table from './components/Table/Table';
import UserRow from './modules/User/components/UserRow';
import UserTableContext from './modules/User/contexts/UserTableContext';

import { userColumns } from './modules/User/constants/UserColumns';
import type { User } from './modules/User/types/User';

import './App.css';
import UserRowList from './modules/User/components/UserRowList';

function App() {
  const users: User[] = [
    {
      id: 1, firstName: "Alice", middleName: "Rose", lastName: "Williams", grade: 1, age: 28, email: "alice@example.com",
      assignments: [
        {id: 1001, name: 'Sorting', due: new Date('2026-02-01').toLocaleString(), score: 80},
        {id: 1002, name: 'Searching', due: new Date('2026-02-28').toLocaleString(), score: 82}
      ]
    }, {
      id: 20, firstName: "Bob", middleName: "Lee", lastName: "Johnson", grade: 2, age: 34, email: "bob@example.com",
      assignments: [
        {id: 1001, name: 'Sorting', due: new Date('2026-02-01').toLocaleString(), score: 76},
        {id: 1002, name: 'Searching', due: new Date('2026-02-28').toLocaleString(), score: 84}
      ]
    }, {
      id: 3, firstName: "Charlie", middleName: "Jane", lastName: "Anderson", grade: 2, age: 25, email: "charlie@example.com",
      assignments: [
        {id: 1001, name: 'Sorting', due: new Date('2026-02-01').toLocaleString(), score: 88}
      ]
    }, {
      id: 4, firstName: "David", middleName: "Max", lastName: "Harris", grade: 1, age: 50, email: "david@example.com",
      assignments: [
        {id: 1002, name: 'Searching', due: new Date('2026-02-28').toLocaleString(), score: 78}
      ]
    }, {
      id: 5, firstName: "Evelyn", middleName: "Marie", lastName: "Clark", grade: 2, age: 41, email: "evelyn@example.com",
      assignments: [
        {id: 1002, name: 'Searching', due: new Date('2026-02-28').toLocaleString(), score: 74}
      ]
    }
  ];

  return (
    <Table
      dataSource={{data: users}}
      columns={userColumns}
      Context={UserTableContext}
      RowListComponent={UserRowList}
      RowComponent={UserRow}
    />
  )
}

export default App
