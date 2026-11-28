
import { useState } from "react";
import {
  STATUS_OPTIONS,
  PRIORITY_OPTIONS,
  SORT_OPTIONS,
} from "../../utils/constants.js";
import {
  MagnifyingGlass,
  ArrowUp,
  ArrowDown,
  ArrowCounterClockwise,
  FunnelSimple,
  CaretDown,
} from "@phosphor-icons/react";

export default function TaskFilters({ filters, onChange, onReset }) {
  const [expanded, setExpanded] = useState(true);

  const labelStyle =
    "mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-kumo-subtle";

  const inputStyle =
    "h-9 w-full min-w-0 rounded-md border border-kumo-line bg-kumo-base px-3 text-[13px] text-kumo-default outline-none transition-colors hover:border-kumo-accent focus:border-kumo-accent focus:ring-1 focus:ring-kumo-accent";

  return (
    <div className="w-full min-w-0 rounded-xl border border-kumo-line bg-kumo-base">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-1 md:py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-kumo-fill text-kumo-default">
            <FunnelSimple size={17} weight="bold" />
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-kumo-default">
              Filters
            </h3>
            <p className="text-[11px] text-kumo-subtle">
              Find and organize your tasks
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-kumo-default transition-colors hover:bg-kumo-fill"
        >
          {expanded ? "Hide" : "Show"}
          <CaretDown
            size={14}
            className={`transition-transform ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {expanded && (
        <div className="px-4 pb-4 pt-2">
          {/* Search row */}
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-end">
            {/* Search */}
            <div className="min-w-0 flex-1">
              <label className={labelStyle}>Search tasks</label>

              <div className="relative">
                <MagnifyingGlass
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-kumo-subtle"
                />

                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => onChange("search", e.target.value)}
                  placeholder="Search by title or description..."
                  className={`${inputStyle} pl-9`}
                />
              </div>
            </div>

            {/* Overdue + Clear */}
            <div className="flex items-center justify-between gap-2 lg:justify-end">
              <label className="flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-md border border-kumo-line bg-kumo-fill px-3 text-[13px] text-kumo-default transition-colors hover:border-kumo-accent">
                <input
                  type="checkbox"
                  checked={filters.overdueOnly}
                  onChange={(e) =>
                    onChange("overdueOnly", e.target.checked)
                  }
                  className="h-3.5 w-3 accent-blue-600"
                />
                <span>Overdue only</span>
              </label>

              <button
                type="button"
                onClick={onReset}
                className="flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-md border border-kumo-line px-2 md:px-3 text-xs font-medium text-kumo-subtle transition-colors hover:bg-kumo-fill hover:text-kumo-default"
              >
                <ArrowCounterClockwise size={14} />
                Clear filters
              </button>
            </div>
          </div>

          {/* Filter Options */}
          <div className="mt-4 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">
            <div className="min-w-0">
              <label className={labelStyle}>Status</label>
              <select
                value={filters.status}
                onChange={(e) => onChange("status", e.target.value)}
                className={inputStyle}
              >
                <option value="">All Statuses</option>
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label className={labelStyle}>Priority</label>
              <select
                value={filters.priority}
                onChange={(e) => onChange("priority", e.target.value)}
                className={inputStyle}
              >
                <option value="">All Priorities</option>
                {PRIORITY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label className={labelStyle}>Sort By</label>
              <select
                value={filters.sortBy}
                onChange={(e) => onChange("sortBy", e.target.value)}
                className={inputStyle}
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label className={labelStyle}>Order</label>
              <button
                type="button"
                onClick={() =>
                  onChange(
                    "order",
                    filters.order === "asc" ? "desc" : "asc"
                  )
                }
                className={`${inputStyle} flex items-center justify-center gap-2`}
              >
                {filters.order === "asc" ? (
                  <>
                    <ArrowUp size={15} />
                    <span>Ascending</span>
                  </>
                ) : (
                  <>
                    <ArrowDown size={15} />
                    <span>Descending</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
