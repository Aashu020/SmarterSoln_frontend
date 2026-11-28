
import { StatusBadge, PriorityBadge } from "../common/Badge.jsx";
import { formatDate } from "../../utils/date.js";
import {
  CheckCircle,
  PencilSimple,
  Trash,
  CalendarBlank,
  ClipboardText,
  User,
  Users,
} from "@phosphor-icons/react";

export default function TaskTable({
  tasks,
  onEdit,
  onDelete,
  onComplete,
}) {
  const actionButton =
    "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-kumo-accent/20";

  return (
    <div className="w-full overflow-x-auto overscroll-x-contain">
      <table className="w-full min-w-[1050px] border-collapse text-left">

        {/* Table header */}
        <thead>
          <tr className="border-b border-kumo-line bg-kumo-fill">
            <th className="w-[25%] border-r border-kumo-line px-4 py-4 text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
              Task
            </th>

            <th className="border-r border-kumo-line px-3 py-4 text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
              Assigned To
            </th>

            <th className="border-r border-kumo-line px-3 py-4 text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
              Assigned By
            </th>

            <th className="border-r border-kumo-line px-3 py-4 text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
              Status
            </th>

            <th className="border-r border-kumo-line px-3 py-4 text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
              Priority
            </th>

            <th className="border-r border-kumo-line px-3 py-4 text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
              Due date
            </th>

            <th className="px-4 py-4 text-right text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
              Actions
            </th>
          </tr>
        </thead>

        {/* Table body */}
        <tbody className="divide-y divide-kumo-line bg-kumo-base">
          {tasks.map((t) => (
            <tr
              key={t.id}
              className="transition-colors hover:bg-kumo-fill/70"
            >
              {/* Task */}
              <td className="max-w-[260px] border-r border-kumo-line px-4 py-4">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-kumo-line bg-kumo-fill">
                    <ClipboardText
                      size={17}
                      weight="duotone"
                      className="text-kumo-subtle"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-kumo-default">
                      {t.title}
                    </p>

                    {t.description && (
                      <p className="mt-1 line-clamp-1 text-xs leading-5 text-kumo-subtle">
                        {t.description}
                      </p>
                    )}
                  </div>
                </div>
              </td>

              {/* Assigned To */}
              <td className="border-r border-kumo-line px-3 py-4">
                {t.assigneeName ? (
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-kumo-fill text-xs font-semibold uppercase text-kumo-default">
                      {t.assigneeName.charAt(0)}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-kumo-default">
                        {t.assigneeName}
                      </p>

                      <p className="truncate text-xs text-kumo-subtle">
                        {t.assigneeEmail || "No email available"}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-xs text-kumo-subtle">
                    <User size={16} />
                    Unassigned
                  </div>
                )}
              </td>

              {/* Assigned By */}
              <td className="border-r border-kumo-line px-3 py-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-kumo-line bg-kumo-base text-kumo-subtle">
                    <Users size={16} />
                  </div>

                  <p className="truncate text-sm font-medium text-kumo-default">
                    {t.createdByName || "Unknown"}
                  </p>
                </div>
              </td>

              {/* Status */}
              <td className="whitespace-nowrap border-r border-kumo-line px-3 py-4">
                <StatusBadge value={t.status} />
              </td>

              {/* Priority */}
              <td className="whitespace-nowrap border-r border-kumo-line px-3 py-4">
                <PriorityBadge value={t.priority} />
              </td>

              {/* Due date */}
              <td className="whitespace-nowrap border-r border-kumo-line px-3 py-4">
                {t.dueDate ? (
                  <div className="flex flex-col items-start gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <CalendarBlank
                        size={15}
                        className="text-kumo-subtle"
                      />

                      <span
                        className={`text-xs font-medium ${
                          t.isOverdue
                            ? "text-red-600"
                            : "text-kumo-default"
                        }`}
                      >
                        {formatDate(t.dueDate)}
                      </span>
                    </div>

                    {t.isOverdue && (
                      <span className="rounded-md border border-red-200 bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-red-700">
                        Overdue
                      </span>
                    )}
                  </div>
                ) : (
                  <span className="text-xs text-kumo-subtle">—</span>
                )}
              </td>

              {/* Actions */}
              <td className="whitespace-nowrap px-4 py-4">
                <div className="flex items-center justify-end gap-2">

                  {t.status !== "completed" && (
                    <button
                      type="button"
                      onClick={() => onComplete?.(t)}
                      title="Mark complete"
                      aria-label={`Mark ${t.title} as complete`}
                      className={`${actionButton} border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-300 hover:bg-emerald-100`}
                    >
                      <CheckCircle size={17} weight="bold" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onEdit(t)}
                    title="Edit task"
                    aria-label={`Edit ${t.title}`}
                    className={`${actionButton} border-kumo-line bg-kumo-base text-kumo-subtle hover:bg-kumo-fill hover:text-kumo-default`}
                  >
                    <PencilSimple size={16} weight="bold" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(t)}
                    title="Delete task"
                    aria-label={`Delete ${t.title}`}
                    className={`${actionButton} border-red-200 bg-kumo-base text-red-600 hover:bg-red-50`}
                  >
                    <Trash size={16} weight="bold" />
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {/* Empty state */}
          {tasks.length === 0 && (
            <tr>
              <td colSpan={7} className="px-4 py-14 text-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-kumo-line bg-kumo-fill">
                    <ClipboardText
                      size={25}
                      weight="duotone"
                      className="text-kumo-subtle"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-kumo-default">
                      No tasks available
                    </p>

                    <p className="mt-1 text-xs text-kumo-subtle">
                      Tasks will appear here when they are created.
                    </p>
                  </div>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
