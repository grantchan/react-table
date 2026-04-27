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
import ColumnContext from './contexts/ColumnContext';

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
      RowComponent: React.ComponentType<{data: T, columns: Column<T, K>[]}>
    }>;
    RowComponent?: React.ComponentType<{data: T,
      columns: Column<T, K>[]
    }>;
  }) {

  return (
    <table>
      <Context>
        <DataContext dataSource={dataSource}>
          <SortContext>
            <GroupContext>
              <ColumnContext dataColumns={columns}>
                  <Toolbar />

                  <Head />

                  <Body
                    RowListComponent={RowListComponent}
                    RowComponent={RowComponent}
                  />

                  <Foot />
              </ColumnContext>
            </GroupContext>
          </SortContext>
        </DataContext>
      </Context>
    </table>
  );
}

export default Table;