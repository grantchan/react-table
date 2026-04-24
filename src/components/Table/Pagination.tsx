import { useState } from "react";
import { useDataContext } from "./contexts/DataContext";

function Pagination({ numOfSibling=1 }: {
  numOfSibling?: number;
}) {
  const [currentPage, setCurrentPage] = useState(1);

  const {totalRows, params, setParams} = useDataContext();

  const paramSize = params?.get('size');
  const pageSize = paramSize ? Number(paramSize) : Number.MAX_SAFE_INTEGER;
  const totalPages = Math.ceil((totalRows ?? 1) / pageSize);

  const pages: (number | '...')[] = [];
  const left = Math.max(currentPage - numOfSibling, 1);
  const right = Math.min(currentPage + numOfSibling, totalPages);

  // Left ellipsis
  if (left > 1) {
    pages.push('...');
  }

  // Visible window
  for (let i = left; i <= right; i++) {
    pages.push(i);
  }

  // Right ellipsis
  if (right < totalPages) {
    pages.push('...');
  }


  function gotoPage(num: number) {
    setCurrentPage(num);

    setParams(prev => {
      const newParams = new URLSearchParams(prev);
      
      newParams.set("page", String(num - 1));

      return newParams;
    });
  }

  return (
    <div className='pagination'>
      {/* First Page */}
      <button
        onClick={() => gotoPage(1)}
        disabled={currentPage === 1}
      >
        {'<<'}
      </button>

      {/* Previous Page */}
      <button
        onClick={() => gotoPage(Math.max(currentPage - 1, 1))}
        disabled={currentPage === 1}
      >
        {'<'}
      </button>

      {
        pages.map((p, i) =>
            p === '...' ? (
              <span key={i} style={{ margin: '0 6px' }}>
                ...
              </span>
            ) : (
              <button
                key={i}
                onClick={() => gotoPage(p)}
                style={{
                  fontWeight: currentPage === p ? 'bold' : 'normal',
                }}
              >
                {p}
              </button>
            )
          )}

      <button
        onClick={() => gotoPage(Math.min(currentPage + 1, totalPages))}
        disabled={currentPage === totalPages}
      >
        {'>'}
      </button>

      <button
        onClick={() => gotoPage(totalPages)}
        disabled={currentPage === totalPages}
      >
        {'>>'}
      </button>
    </div>
  )
}

export default Pagination;
