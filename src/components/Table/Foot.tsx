import Pagination from "./Pagination";

function Foot({ numOfSelectedRows, numOfTotalRows }: {
  numOfSelectedRows: number;
  numOfTotalRows: number;
}) {
  const pageSize = 10;

  return (
    <tfoot>
      <tr>
        <td colSpan={999}>
          <div className='footer'>
            <div className='summary'>
              { numOfSelectedRows} of { numOfTotalRows } row(s) selected
            </div>
            <Pagination
              numOfTotalRows={numOfTotalRows}
              pageSize={pageSize}
            />
          </div>
        </td>
      </tr>
    </tfoot>
  )
}

export default Foot;