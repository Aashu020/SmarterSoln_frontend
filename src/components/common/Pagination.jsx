
import {
  CaretLeft,
  CaretRight,
  CaretDoubleLeft,
  CaretDoubleRight,
} from "@phosphor-icons/react";

export default function Pagination({ pagination, onPageChange }) {
  if (!pagination) return null;

  const { page, totalPages, total, limit } = pagination;

  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  const buttonStyle =
    "inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-lg border border-kumo-line bg-kumo-base px-2.5 text-xs font-semibold text-kumo-default transition-all duration-200 hover:bg-kumo-fill disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* Results Info */}
      <p className="text-center text-xs text-kumo-subtle sm:text-left sm:text-sm">
        Showing{" "}
        <span className="font-semibold text-kumo-strong">
          {from}–{to}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-kumo-strong">
          {total}
        </span>{" "}
        tasks
      </p>

      {/* Pagination Controls */}
      <div className="flex w-full items-center justify-center gap-1.5 sm:w-auto sm:justify-end sm:gap-2">
        {/* First Page */}
        <button
          type="button"
          className={`${buttonStyle} w-9 px-0`}
          disabled={page <= 1}
          onClick={() => onPageChange(1)}
          aria-label="First page"
          title="First page"
        >
          <CaretDoubleLeft size={15} weight="bold" />
        </button>

        {/* Previous */}
        <button
          type="button"
          className={`${buttonStyle} flex-1 sm:flex-none`}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <CaretLeft size={15} weight="bold" />
          <span>Prev</span>
        </button>

        {/* Current Page */}
        <div className="flex h-9 min-w-[58px] shrink-0 items-center justify-center rounded-lg border border-kumo-line bg-kumo-fill px-2 text-xs font-semibold text-kumo-strong">
          {page} / {totalPages}
        </div>

        {/* Next */}
        <button
          type="button"
          className={`${buttonStyle} flex-1 sm:flex-none`}
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <span>Next</span>
          <CaretRight size={15} weight="bold" />
        </button>

        {/* Last Page */}
        <button
          type="button"
          className={`${buttonStyle} w-9 px-0`}
          disabled={page >= totalPages}
          onClick={() => onPageChange(totalPages)}
          aria-label="Last page"
          title="Last page"
        >
          <CaretDoubleRight size={15} weight="bold" />
        </button>
      </div>
    </div>
  );
}
