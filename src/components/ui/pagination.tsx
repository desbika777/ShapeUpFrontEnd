import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';

type PaginationProps = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <button className="flex items-center gap-2 text-sm text-slate-600 disabled:opacity-40" onClick={() => onChange(page - 1)} disabled={page <= 1}>
        <ChevronLeft size={16} /> Anterior
      </button>
      <div className="flex items-center gap-2">
        {Array.from({ length: totalPages }, (_, index) => index + 1).slice(0, 5).map((item) => (
          <button
            key={item}
            onClick={() => onChange(item)}
            className={cn('h-9 w-9 rounded-full text-sm font-semibold', item === page ? 'bg-teal text-white' : 'bg-slate-100 text-slateblue')}
          >
            {item}
          </button>
        ))}
      </div>
      <button className="flex items-center gap-2 text-sm text-slate-600 disabled:opacity-40" onClick={() => onChange(page + 1)} disabled={page >= totalPages}>
        Proxima <ChevronRight size={16} />
      </button>
    </div>
  );
}
