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
import PaginationContext from './contexts/PaginationContext';
import FilterContext from './contexts/FilterContext';

function Table <
  T extends {id: number},
  K extends keyof T
> ({
   className,
   dataSource,
   columns,
   Context,
   RowListComponent = RowList,
   RowComponent = Row,
   ToolbarComponent = Toolbar
  }: {
    className?: string;
    dataSource: WithDataProps<T> | WithEndpointProps;
    columns: Column<T, K>[];
    Context: React.ComponentType<{children: React.ReactNode}>;
    RowListComponent?: React.ComponentType<{
      groupedData: Record<string, T[]>,
      RowComponent: React.ComponentType<{data: T, columns: Column<T, K>[]}>
    }>;
    RowComponent?: React.ComponentType<{data: T, columns: Column<T, K>[]}>;
    ToolbarComponent?: React.ComponentType;
  }) {

  return (
    <table className={className}>
      <DataContext dataSource={dataSource}>
        <PaginationContext>
          <FilterContext>
            <SortContext>
              <GroupContext>
                <ColumnContext dataColumns={columns}>
                  <Context>
                    <ToolbarComponent />

                    <Head />

                    <Body
                      RowListComponent={RowListComponent}
                      RowComponent={RowComponent}
                    />
                    <Foot />
                  </Context>
                </ColumnContext>
              </GroupContext>
            </SortContext>
          </FilterContext>
        </PaginationContext>
      </DataContext>
    </table>
  );
}

export default Table;