
import type { Column } from "./Column";
import Pagination from "./Pagination";

import "./Foot.css";

function Foot<
  T extends {id: number},
  K extends keyof T
> ({
  data,
  columns
} : {
  data: T[];
  columns: Column<T, K>[]
}) {
  const pageSize = 10;

  return (
    <tfoot>
      <tr>
        <td colSpan={999}>
          <div className='footer'>
            <div className='summary'>
              {data.length} row(s)
              {
                /* { ctx.selected.size } of { data.length } row(s) selected */
              }
            </div>
            <Pagination
              numOfTotalRows={data.length}
              pageSize={pageSize}
            />
          </div>
        </td>
      </tr>
    </tfoot>
  )
}

export default Foot;