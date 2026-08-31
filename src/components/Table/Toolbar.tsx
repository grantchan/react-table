import type { Column } from "./Column";
import { useColumnContext } from "./contexts/ColumnContext";

import "./Toolbar.css";
import FiltersButton from "./buttons/FiltersButton";
import ColumnsButton from "./buttons/ColumnsButton";

function Toolbar<
  T extends { id: number },
  K extends keyof T
>() {
  const { columns } = useColumnContext();

  const dataColumns: Column<T, K>[] = [];

  function dfs(columns: Column<T, K>[]) {
    columns
      .forEach(column => {
        if (column.children && column.children.length > 0) {
          dfs(column.children);
        } else {
          dataColumns.push(column);
        }
      })
  }
  dfs(columns);
  
  return (
    <caption>
      <div className="toolbar">
        <div className="left">
        </div>

        <div className="right">
          {
            dataColumns
              .filter(column => column?.filter && column?.dbColumn)
              .length > 0 && (<FiltersButton columns={dataColumns} />)
          }
          <ColumnsButton columns={dataColumns} />
        </div>

      </div>
    </caption>
  )
}

export default Toolbar;