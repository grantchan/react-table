import type { Column } from './types';
import Head from './Head';
import Body from './Body';

import './Table.css';

function Table<T>({ data, columns, groupby }: {
  data: T[];
  columns: Column<T>[];
  groupby?: keyof T;
}) {

  return (
    <table>
      <Head columns={columns} />
      <Body columns={columns} data={data} groupby={groupby} />
    </table>
  );
}

export default Table;