import { useState } from 'react';

import type { Column } from './Column';

import Toolbar from './Toolbar'
import Head from './Head';
import Body from './Body';
import Row from './Row';
import Foot from './Foot';

import './Table.css';
import RowList from './RowList';
import SortContext from './SortContext';
import GroupContext from './GroupContext';

function Table <
  T extends {id: number},
  K extends keyof T
> ({
   data,
   columns,
   Context,
   RowListComponent = RowList,
   RowComponent = Row
  }: {
    data: T[];
    columns: Column<T, K>[];
    Context: React.ComponentType<{children: React.ReactNode}>;
    RowListComponent?: React.ComponentType<{
      groupedData: Record<string, T[]>,
      columns: Column<T, K>[],
      RowComponent: React.ComponentType<{data: T, columns: Column<T, K>[]}>
    }>;
    RowComponent?: React.ComponentType<{data: T,
      columns: Column<T, K>[]
    }>;
  }) {
  const [dataColumns, setDataColumns] = useState<Column<T, K>[]>(columns);

  return (
    <table>
      <Context>
        <SortContext>
          <GroupContext>
            <Toolbar columns={dataColumns} setColumns={setDataColumns} />

            <Head columns={dataColumns} />

            <Body
              data={data}
              columns={dataColumns}
              RowListComponent={RowListComponent}
              RowComponent={RowComponent}
            />

            <Foot
              data={data}
              columns={dataColumns}
            />
          </GroupContext>
        </SortContext>
      </Context>
    </table>
  );
}

export default Table;