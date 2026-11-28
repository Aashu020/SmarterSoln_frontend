
import { useState } from "react";
import { Button, LayerCard } from "@cloudflare/kumo";
import {
  Plus,
  ClipboardText,
  ArrowClockwise,
} from "@phosphor-icons/react";

import useTasks from "../hooks/useTasks.js";
import useDebounce from "../hooks/useDebounce.js";
import { updateTask, deleteTask } from "../api/tasks.js";

import TaskFilters from "../components/tasks/TaskFilters.jsx";
import TaskTable from "../components/tasks/TaskTable.jsx";
import TaskFormModal from "../components/tasks/TaskFormModal.jsx";
import ConfirmDialog from "../components/common/ConfirmDialog.jsx";
import Pagination from "../components/common/Pagination.jsx";
import EmptyState from "../components/common/EmptyState.jsx";
import ErrorBanner from "../components/common/ErrorBanner.jsx";

const PAGE_SIZE = 10;

export default function TasksPage() {
  const initial = {
    search: "",
    status: "",
    priority: "",
    sortBy: "created_at",
    order: "desc",
    overdue: false,
  };

  const [filters, setFilters] = useState(initial);
  const [page, setPage] = useState(1);
  const [formTask, setFormTask] = useState(undefined);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState("");
  const [completing, setCompleting] = useState(false);

  const debouncedSearch = useDebounce(filters.search);

  const params = {
    page,
    limit: PAGE_SIZE,
    search: debouncedSearch || undefined,
    status: filters.status || undefined,
    priority: filters.priority || undefined,
    overdue: filters.overdue || undefined,
    sortBy: filters.sortBy,
    order: filters.order,
  };

  const {
    data,
    pagination,
    loading,
    error,
    reload,
  } = useTasks(params);

  const changeFilters = (field, value) => {
    if (typeof field === "object" && field !== null) {
      setFilters(field);
    } else {
      const key = field === "overdueOnly" ? "overdue" : field;

      setFilters((current) => ({
        ...current,
        [key]: value,
      }));
    }

    setPage(1);
  };

  const handleEdit = (task) => {
    if (task.status === "completed") {
      setActionError("Completed tasks cannot be edited.");
      return;
    }

    setActionError("");
    setFormTask(task);
  };

  const handleComplete = async (task) => {
    if (task.status === "completed" || completing) return;

    setActionError("");
    setCompleting(true);

    try {
      await updateTask(task.id, {
        status: "completed",
      });

      await reload();
    } catch (error) {
      setActionError(
        error.userMessage ||
        error.message ||
        "Failed to complete task"
      );
    } finally {
      setCompleting(false);
    }
  };

  const handleTaskSaved = async () => {
    setFormTask(undefined);
    setActionError("");
    await reload();
  };

  const handleDelete = async () => {
    if (!toDelete) return;

    setDeleting(true);
    setActionError("");

    try {
      await deleteTask(toDelete.id);
      setToDelete(null);

      if (data.length === 1 && page > 1) {
        setPage((current) => current - 1);
      } else {
        await reload();
      }
    } catch (error) {
      setActionError(
        error.userMessage ||
        error.message ||
        "Unable to delete task"
      );
      setToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-7">

      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 border-b border-kumo-line pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
            Workspace management
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-kumo-strong">
            My Tasks
          </h1>

          <p className="mt-2 text-sm text-kumo-subtle">
            Manage, organize, and track your tasks in one place.
          </p>
        </div>

        <Button onClick={() => setFormTask(null)}>
          <span className="shadow-md border border-kumo-line hover:border hover:rounded-none rounded-lg hover:border-kumo-line gap-1 px-5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95">
            New Task
          </span>
        </Button>
      </div>

      {/* Error message */}
      <ErrorBanner
        message={error || actionError}
        onRetry={error ? reload : undefined}
      />

      {/* Filters */}
      <LayerCard className="border border-kumo-line">
        <LayerCard.Secondary>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-kumo-strong">
                Filters
              </h2>
              <p className="mt-1 text-xs font-normal text-kumo-subtle">
                Find and organize your tasks.
              </p>
            </div>
          </div>
        </LayerCard.Secondary>

        <LayerCard.Primary>
          <TaskFilters
            filters={filters}
            onChange={changeFilters}
            onReset={() => changeFilters(initial)}
          />
        </LayerCard.Primary>
      </LayerCard>

      {/* Task table */}
      <LayerCard className="overflow-hidden border border-kumo-line">
        <LayerCard.Secondary>
          <div className="w-full flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-kumo-info-tint text-kumo-info">
                <ClipboardText size={20} weight="duotone" />
              </div>

              <div>
                <h2 className="text-base font-semibold text-kumo-strong">
                  All Tasks
                </h2>
                <p className="mt-1 text-xs font-normal text-kumo-subtle">
                  Your task list and current status.
                </p>
              </div>
            </div>

            <span className="rounded-full bg-kumo-fill px-3 py-1 text-xs font-semibold text-kumo-subtle">
              {pagination?.total ?? data.length} tasks
            </span>
          </div>
        </LayerCard.Secondary>

        <LayerCard.Primary>
          <div
            className={
              loading || completing
                ? "opacity-60 transition-opacity"
                : ""
            }
          >
            {data.length > 0 ? (
              <TaskTable
                tasks={data}
                onEdit={handleEdit}
                onDelete={setToDelete}
                onComplete={handleComplete}
              />
            ) : (
              !loading &&
              !error && (
                <div className="py-1">
                  <EmptyState
                    title="No tasks found"
                    text="There are no tasks matching your current filters. Create a new task or adjust your filters to see results."
                    action={
                      <Button
                        onClick={() => setFormTask(null)}
                      >
                        <span className="shadow-md border border-kumo-line hover:border hover:rounded-none rounded-lg hover:border-kumo-line gap-1 px-5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95">
                          <span>Create your first task</span>
                        </span>
                      </Button>
                    }
                  />
                </div>
              )
            )}
          </div>

          {/* Pagination */}
          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div className="mt-5 border-t border-kumo-line pt-5">
              <Pagination
                pagination={{
                  ...pagination,
                  page,
                  limit: PAGE_SIZE,
                }}
                onPageChange={setPage}
              />
            </div>
          )}
        </LayerCard.Primary>
      </LayerCard>

      {/* Create / Edit modal */}
      {formTask !== undefined && (
        <TaskFormModal
          task={formTask}
          onClose={() => setFormTask(undefined)}
          onSaved={handleTaskSaved}
        />
      )}

      {/* Delete confirmation */}
      {toDelete && (
        <ConfirmDialog
          title="Delete task"
          message={`Delete "${toDelete.title}"? This can't be undone.`}
          busy={deleting}
          onConfirm={handleDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}
