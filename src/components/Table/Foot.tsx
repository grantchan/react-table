
function Foot({ numOfSelectedRows, numOfTotalRows }: {
  numOfSelectedRows: number;
  numOfTotalRows: number;
}) {

  const pageSize = 10;
  const totalPages = Math.ceil(numOfTotalRows / pageSize);

  return (
    <tfoot>
      <tr>
        <td colSpan={999}>
          <div className='footer'>
            <div className='summary'>
              { numOfSelectedRows} of { numOfTotalRows } row(s) selected
            </div>
            <div className='pagination'>
              <button>{'<<'}</button>
              <button>{'<'}</button>
              { Array.from({ length: totalPages }, (_, i) => <button key={i+1}>{i+1}</button>) }
              <button>{'>'}</button>
              <button>{'>>'}</button>
            </div>
          </div>
        </td>
      </tr>
    </tfoot>
  )
}

export default Foot;