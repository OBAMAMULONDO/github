import { ChevronLeft, ChevronRight } from 'lucide-react';
export default function Pagination({ page, pages, onPage }) {
  if (pages <= 1) return null;
  return (
    <div className="flex items-center justify-end gap-1 mt-6">
      <button className="btn-secondary !px-3" disabled={page <= 1} onClick={() => onPage(page - 1)}><ChevronLeft className="w-4 h-4"/></button>
      <span className="px-3 text-sm text-slate-600">Page {page} of {pages}</span>
      <button className="btn-secondary !px-3" disabled={page >= pages} onClick={() => onPage(page + 1)}><ChevronRight className="w-4 h-4"/></button>
    </div>
  );
}
