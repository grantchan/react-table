import { useState } from 'react';

import type { Column } from './Column';

import Toolbar from './Toolbar'
import Head from './Head';
import Body from './Body';
import Row from './Row';
import Foot from './Foot';

import './Table.css';
import RowList from './RowList';
import SortContext from './contexts/SortContext';
import GroupContext from './contexts/GroupContext';
import DataContext from './contexts/DataContext';

function Table <
  T extends {id: number},
  K extends keyof T
> ({
   dataSource,
   columns,
   Context,
   RowListComponent = RowList,
   RowComponent = Row
  }: {
    dataSource: WithDataProps<T> | WithEndpointProps;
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
            <DataContext dataSource={dataSource}>
              <Toolbar columns={dataColumns} setColumns={setDataColumns} />

              <Head columns={dataColumns} />

              <Body
                columns={dataColumns}
                RowListComponent={RowListComponent}
                RowComponent={RowComponent}
              />

              <Foot />
            </DataContext>
          </GroupContext>
        </SortContext>
      </Context>
    </table>
  );
}

export default Table;