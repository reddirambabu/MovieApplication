import Button from '../../ui/Button/Button';

import './Pagination.css';

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null;
  }

  const getPages = () => {
    const pages = [];

    const startPage = Math.max(1, currentPage - 2);

    const endPage = Math.min(totalPages, currentPage + 2);

    for (let page = startPage; page <= endPage; page += 1) {
      pages.push(page);
    }

    return pages;
  };

  return (
    <nav className="pagination" aria-label="Movie pagination">
      <Button
        type="button"
        variant="secondary"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </Button>

      <div className="pagination__pages">
        {getPages().map((page) => (
          <button
            key={page}
            type="button"
            className={`pagination__page ${currentPage === page ? 'pagination__page--active' : ''}`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}
      </div>

      <Button
        type="button"
        variant="secondary"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </Button>
    </nav>
  );
}

export default Pagination;
