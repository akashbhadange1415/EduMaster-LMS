import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Pagination.css';

/**
 * Reusable accessible pagination bar showing page range summary and numbered page controls.
 */
function Pagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  itemLabel = 'courses',
  onPageChange,
}) {
  if (totalItems === 0 || totalPages <= 1) {
    return null;
  }

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="em-pagination-bar d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3 mt-4 pt-3 border-top">
      <p className="small text-muted mb-0">
        Showing <strong>{startItem}</strong>&ndash;<strong>{endItem}</strong> of{' '}
        <strong>{totalItems}</strong> {itemLabel} (Page <strong>{currentPage}</strong> of{' '}
        <strong>{totalPages}</strong>)
      </p>

      <nav aria-label={`${itemLabel} pagination`}>
        <ul className="pagination pagination-sm mb-0 em-pagination-list">
          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
            <button
              type="button"
              className="page-link em-page-btn d-inline-flex align-items-center gap-1"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => onPageChange(currentPage - 1)}
            >
              <FaChevronLeft size={10} aria-hidden="true" />
              <span>Prev</span>
            </button>
          </li>

          {pageNumbers.map((pageNum) => (
            <li
              key={pageNum}
              className={`page-item ${pageNum === currentPage ? 'active' : ''}`}
            >
              <button
                type="button"
                className="page-link em-page-btn"
                aria-label={`Page ${pageNum}`}
                aria-current={pageNum === currentPage ? 'page' : undefined}
                onClick={() => onPageChange(pageNum)}
              >
                {pageNum}
              </button>
            </li>
          ))}

          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
            <button
              type="button"
              className="page-link em-page-btn d-inline-flex align-items-center gap-1"
              aria-label="Next page"
              disabled={currentPage === totalPages}
              onClick={() => onPageChange(currentPage + 1)}
            >
              <span>Next</span>
              <FaChevronRight size={10} aria-hidden="true" />
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Pagination;
