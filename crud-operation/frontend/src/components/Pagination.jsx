import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

export default function Pagination({ page, pages, onPage }) {
  if (pages <= 1) return null;
  return (
    <div className="flex items-center justify-end gap-1 mt-4">
      <button className="btn-secondary !px-3" disabled={page <= 1} onClick={() => onPage(page - 1)}>
        <FontAwesomeIcon icon={faChevronLeft} />
      </button>
      <span className="px-3 text-sm text-slate-600 dark:text-slate-300">Page {page} of {pages}</span>
      <button className="btn-secondary !px-3" disabled={page >= pages} onClick={() => onPage(page + 1)}>
        <FontAwesomeIcon icon={faChevronRight} />
      </button>
    </div>
  );
}
