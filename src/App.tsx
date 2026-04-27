
import Table from './components/Table/Table';
import UserRow from './modules/User/components/UserRow';
import UserTableContext from './modules/User/contexts/UserTableContext';

import { userColumns } from './modules/User/constants/UserColumns';

import './App.css';
import UserRowList from './modules/User/components/UserRowList';

function App() {

  return (
    <Table
      dataSource={{endpoint: "/api/users", params: new URLSearchParams("limit=6")}}
      columns={userColumns}
      Context={UserTableContext}
      RowListComponent={UserRowList}
      RowComponent={UserRow}
    />
  )
}

export default App
