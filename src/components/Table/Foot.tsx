import Pagination from "./Pagination";

import "./Foot.css";
import { useDataContext } from "./contexts/DataContext";

function Foot() {
  const pageSize = 10;

  const {data} = useDataContext();
  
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