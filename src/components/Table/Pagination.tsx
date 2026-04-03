import { useState } from "react";

function Pagination({ numOfTotalRows, pageSize, numOfSibling=1 }: {
  numOfTotalRows: number;
  pageSize: number;
  numOfSibling?: number;
}) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(numOfTotalRows / pageSize);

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

  return (
    <div className='pagination'>
      {/* First Page */}
      <button
        onClick={() => setCurrentPage(1)}
        disabled={currentPage === 1}
      >
        {'<<'}
      </button>

      {/* Previous Page */}
      <button
        onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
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
                onClick={() => setCurrentPage(p)}
                style={{
                  fontWeight: currentPage === p ? 'bold' : 'normal',
                }}
              >
                {p}
              </button>
            )
          )}

      <button
        onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
        disabled={currentPage === totalPages}
      >
        {'>'}
      </button>

      <button
        onClick={() => setCurrentPage(totalPages)}
        disabled={currentPage === totalPages}
      >
        {'>>'}
      </button>
    </div>
  )
}

export default Pagination;
