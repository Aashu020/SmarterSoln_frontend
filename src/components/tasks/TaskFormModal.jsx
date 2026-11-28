
import { useEffect, useState } from "react";
import Modal from "../common/Modal.jsx";
import {
  STATUS_OPTIONS,
  PRIORITY_OPTIONS,
} from "../../utils/constants.js";
import { createTask, updateTask } from "../../api/tasks.js";
import { fetchMembers } from "../../api/members.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { Button } from "@cloudflare/kumo";
import {
  ClipboardText,
  User,
  CalendarBlank,
  Flag,
  ListChecks,
  TextAlignLeft,
  XCircle,
  CheckCircle,
  WarningCircle,
  Users,
  MagnifyingGlass,
  CaretDown,
  X,
} from "@phosphor-icons/react";

const empty = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
  dueDate: "",
  assigneeId: "",
};

const validate = (f, isMember, isEdit) => {
  const errors = {};

  if (isMember && isEdit) {
    if (!["in_progress", "completed"].includes(f.status)) {
      errors.status = "Please select In Progress or Completed";
    }
    return errors;
  }

  if (!f.title.trim()) {
    errors.title = "Title is required";
  } else if (f.title.length > 200) {
    errors.title = "Title must be 200 characters or fewer";
  }

  if (f.description.length > 2000) {
    errors.description = "Description must be 2000 characters or fewer";
  }

  return errors;
};

export default function TaskFormModal({ task, onClose, onSaved }) {
  const isEdit = Boolean(task);

  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const isMember = !isAdmin;

  const [form, setForm] = useState(() => ({
    ...empty,
    ...(task || {}),
    status:
      isMember && isEdit && task?.status === "todo"
        ? ""
        : task?.status || "todo",
    dueDate: task?.dueDate
      ? String(task.dueDate).slice(0, 10)
      : "",
    assigneeId: task?.assigneeId || "",
  }));

  const [members, setMembers] = useState([]);
  const [loadingMembers, setLoadingMembers] = useState(false);
  const [memberError, setMemberError] = useState("");

  const [assigneeSearch, setAssigneeSearch] = useState("");
  const [assigneeOpen, setAssigneeOpen] = useState(false);

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isAdmin) return;

    const loadMembers = async () => {
      try {
        setLoadingMembers(true);
        setMemberError("");

        const data = await fetchMembers();
        setMembers(data || []);
      } catch (err) {
        setMemberError(
          err.userMessage || "Unable to load team members."
        );
      } finally {
        setLoadingMembers(false);
      }
    };

    loadMembers();
  }, [isAdmin]);

  const selectedMember = members.find(
    (member) => member.id === form.assigneeId
  );

  const filteredMembers = members.filter((member) => {
    const search = assigneeSearch.trim().toLowerCase();

    return (
      member.name?.toLowerCase().includes(search) ||
      member.email?.toLowerCase().includes(search)
    );
  });

  const set = (key) => (e) => {
    setForm((f) => ({
      ...f,
      [key]: e.target.value,
    }));

    setErrors((prev) => ({
      ...prev,
      [key]: "",
    }));
  };

  const selectAssignee = (member) => {
    setForm((prev) => ({
      ...prev,
      assigneeId: member.id,
    }));

    setAssigneeSearch("");
    setAssigneeOpen(false);
  };

  const clearAssignee = () => {
    setForm((prev) => ({
      ...prev,
      assigneeId: "",
    }));

    setAssigneeSearch("");
    setAssigneeOpen(false);
  };

  const inputStyle =
    "w-full rounded-lg border border-kumo-line bg-kumo-base px-3.5 py-3 text-sm text-kumo-default outline-none transition placeholder:text-kumo-subtle focus:border-kumo-accent focus:ring-2 focus:ring-kumo-accent/20 [color-scheme:light] [&>option]:bg-white [&>option]:text-slate-800";

  const labelStyle =
    "mb-2 block text-xs font-semibold uppercase tracking-wide text-kumo-subtle";

  const sectionStyle =
    "space-y-4 rounded-xl border border-kumo-line bg-kumo-base p-4 sm:p-5";

  const submit = async (e) => {
    e.preventDefault();

    const clientErrors = validate(form, isMember, isEdit);
    setErrors(clientErrors);

    if (Object.keys(clientErrors).length) return;

    const body =
      isMember && isEdit
        ? {
            status: form.status,
          }
        : {
            title: form.title.trim(),
            description: form.description.trim(),
            status: form.status,
            priority: form.priority,
            dueDate: form.dueDate || null,
            ...(isAdmin
              ? { assigneeId: form.assigneeId || null }
              : {}),
          };

    setSaving(true);
    setServerError("");

    try {
      const saved = isEdit
        ? await updateTask(task.id, body)
        : await createTask(body);

      onSaved(saved, isEdit);
    } catch (err) {
      setErrors(err.fieldErrors || {});
      setServerError(
        err.userMessage || err.message || "Unable to save task"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title={isEdit ? "Edit task" : "Create a new task"}
      onClose={onClose}
    >
      <form onSubmit={submit} noValidate className="space-y-4">

        {/* Form introduction */}
        <div className="flex items-center gap-3 rounded-xl border border-kumo-line bg-kumo-fill p-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-kumo-line bg-kumo-base">
            <ClipboardText size={23} weight="duotone" />
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-kumo-default">
              {isEdit ? "Task details" : "New task details"}
            </h3>
            <p className="mt-0.5 text-xs text-kumo-subtle">
              {isMember && isEdit
                ? "Update the progress of your assigned task."
                : "Enter the information below to manage this task."}
            </p>
          </div>
        </div>

        {/* Member: status only */}
        {isMember && isEdit ? (
          <section className={sectionStyle}>
            <div className="flex items-center gap-2 border-b border-kumo-line pb-3">
              <ListChecks size={19} weight="duotone" />
              <h3 className="text-sm font-semibold text-kumo-default">
                Update progress
              </h3>
            </div>

            <div>
              <label htmlFor="task-status" className={labelStyle}>
                Task status
              </label>

              <select
                id="task-status"
                name="status"
                value={form.status}
                onChange={set("status")}
                className={inputStyle}
              >
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>

              {errors.status && (
                <p className="mt-2 text-xs font-medium text-red-600">
                  {errors.status}
                </p>
              )}
            </div>

            <div className="flex items-start gap-2 rounded-lg border border-kumo-line bg-kumo-fill p-3">
              <WarningCircle
                size={17}
                className="mt-0.5 shrink-0 text-kumo-subtle"
              />
              <p className="text-xs leading-5 text-kumo-subtle">
                You can only move this task to In Progress or Completed.
              </p>
            </div>
          </section>
        ) : (
          <>
            {/* Basic information */}
            <section className={sectionStyle}>
              <div className="flex items-center gap-2 border-b border-kumo-line pb-3">
                <TextAlignLeft size={19} weight="duotone" />
                <h3 className="text-sm font-semibold text-kumo-default">
                  Basic information
                </h3>
              </div>

              {/* Title */}
              <div>
                <label htmlFor="task-title" className={labelStyle}>
                  Task title <span className="text-red-500">*</span>
                </label>

                <input
                  id="task-title"
                  type="text"
                  placeholder="e.g. Complete project documentation"
                  value={form.title}
                  onChange={set("title")}
                  maxLength={200}
                  autoFocus
                  className={`${inputStyle} ${
                    errors.title
                      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                      : ""
                  }`}
                />

                {errors.title && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.title}
                  </p>
                )}

                <p className="mt-1 text-right text-xs text-kumo-subtle">
                  {form.title.length}/200
                </p>
              </div>

              {/* Description */}
              <div>
                <label htmlFor="task-description" className={labelStyle}>
                  Description
                </label>

                <textarea
                  id="task-description"
                  rows={4}
                  maxLength={2000}
                  placeholder="Add details about this task..."
                  value={form.description}
                  onChange={set("description")}
                  className={`${inputStyle} resize-y`}
                />

                {errors.description && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.description}
                  </p>
                )}

                <p className="mt-1 text-right text-xs text-kumo-subtle">
                  {form.description.length}/2000
                </p>
              </div>
            </section>

            {/* Assignment */}
            {isAdmin && (
              <section className={sectionStyle}>
                <div className="flex items-center gap-2 border-b border-kumo-line pb-3">
                  <Users size={19} weight="duotone" />
                  <h3 className="text-sm font-semibold text-kumo-default">
                    Assignment
                  </h3>
                </div>

                <div>
                  <label htmlFor="assignee-search" className={labelStyle}>
                    Assign to team member
                  </label>

                  <div className="relative">
                    <div className="relative">
                      <MagnifyingGlass
                        size={18}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-kumo-subtle"
                      />

                      <input
                        id="assignee-search"
                        type="text"
                        value={
                          assigneeOpen
                            ? assigneeSearch
                            : selectedMember
                              ? `${selectedMember.name} (${selectedMember.email})`
                              : assigneeSearch
                        }
                        onChange={(e) => {
                          setAssigneeSearch(e.target.value);
                          setAssigneeOpen(true);
                        }}
                        onFocus={() => {
                          setAssigneeSearch("");
                          setAssigneeOpen(true);
                        }}
                        placeholder={
                          loadingMembers
                            ? "Loading members..."
                            : "Search by name or email..."
                        }
                        disabled={loadingMembers}
                        autoComplete="off"
                        className={`${inputStyle} pl-10 pr-10`}
                      />

                      {assigneeOpen ? (
                        <button
                          type="button"
                          onClick={() => {
                            setAssigneeSearch("");
                            setAssigneeOpen(false);
                          }}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-kumo-subtle hover:text-kumo-default"
                          aria-label="Close member search"
                        >
                          <X size={17} />
                        </button>
                      ) : (
                        <CaretDown
                          size={17}
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-kumo-subtle"
                        />
                      )}
                    </div>

                    {assigneeOpen && (
                      <div className="absolute left-0 right-0 z-30 mt-2 max-h-56 overflow-y-auto rounded-xl border border-kumo-line bg-white p-1 shadow-lg">
                        {/* Unassigned option */}
                        <button
                          type="button"
                          onClick={clearAssignee}
                          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition hover:bg-kumo-fill ${
                            !form.assigneeId
                              ? "bg-kumo-fill text-kumo-strong"
                              : "text-kumo-subtle"
                          }`}
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-kumo-fill text-kumo-subtle">
                            <User size={16} />
                          </div>
                          <span>Unassigned</span>
                          {!form.assigneeId && (
                            <CheckCircle
                              size={17}
                              className="ml-auto text-kumo-success"
                            />
                          )}
                        </button>

                        {filteredMembers.length > 0 ? (
                          filteredMembers.map((member) => (
                            <button
                              key={member.id}
                              type="button"
                              onClick={() => selectAssignee(member)}
                              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition hover:bg-kumo-fill ${
                                form.assigneeId === member.id
                                  ? "bg-kumo-fill"
                                  : ""
                              }`}
                            >
                              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-kumo-fill text-xs font-semibold uppercase text-kumo-default">
                                {member.name?.charAt(0) || "U"}
                              </div>

                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-kumo-default">
                                  {member.name}
                                </p>
                                <p className="truncate text-xs text-kumo-subtle">
                                  {member.email}
                                </p>
                              </div>

                              {form.assigneeId === member.id && (
                                <CheckCircle
                                  size={17}
                                  className="shrink-0 text-kumo-success"
                                />
                              )}
                            </button>
                          ))
                        ) : (
                          <div className="px-3 py-6 text-center">
                            <Users
                              size={22}
                              className="mx-auto mb-2 text-kumo-subtle"
                            />
                            <p className="text-sm font-medium text-kumo-default">
                              No members found
                            </p>
                            <p className="mt-1 text-xs text-kumo-subtle">
                              Try another name or email.
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {selectedMember && !assigneeOpen && (
                    <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-kumo-line bg-kumo-fill px-3 py-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <CheckCircle
                          size={16}
                          className="shrink-0 text-kumo-success"
                        />
                        <p className="truncate text-xs text-kumo-default">
                          Assigned to <strong>{selectedMember.name}</strong>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={clearAssignee}
                        className="shrink-0 text-xs font-medium text-kumo-subtle transition hover:text-kumo-danger"
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  {memberError && (
                    <p className="mt-2 text-xs text-red-600">
                      {memberError}
                    </p>
                  )}
                </div>
              </section>
            )}

            {/* Task settings */}
            <section className={sectionStyle}>
              <div className="flex items-center gap-2 border-b border-kumo-line pb-3">
                <Flag size={19} weight="duotone" />
                <h3 className="text-sm font-semibold text-kumo-default">
                  Task settings
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Status */}
                <div>
                  <label htmlFor="task-status" className={labelStyle}>
                    Status
                  </label>

                  <select
                    id="task-status"
                    value={form.status}
                    onChange={set("status")}
                    className={inputStyle}
                  >
                    {STATUS_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Priority */}
                <div>
                  <label htmlFor="task-priority" className={labelStyle}>
                    Priority
                  </label>

                  <select
                    id="task-priority"
                    value={form.priority}
                    onChange={set("priority")}
                    className={inputStyle}
                  >
                    {PRIORITY_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Due date */}
              <div>
                <label htmlFor="task-due-date" className={labelStyle}>
                  Due date
                </label>

                <div className="relative">
                  <CalendarBlank
                    size={18}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-kumo-subtle"
                  />

                  <input
                    id="task-due-date"
                    type="date"
                    value={form.dueDate}
                    onChange={set("dueDate")}
                    className={`${inputStyle} pl-10`}
                  />
                </div>

                {errors.dueDate && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.dueDate}
                  </p>
                )}
              </div>
            </section>
          </>
        )}

        {/* Server error */}
        {serverError && (
          <div
            className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            role="alert"
          >
            <XCircle size={18} className="mt-0.5 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-kumo-line pt-4 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={saving}
          >
            <span className="shadow-md border border-kumo-line hover:border hover:rounded-none rounded-lg hover:border-kumo-line gap-1 px-5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95">
              Cancel
            </span>
          </Button>

          <Button
            type="submit"
            disabled={saving}
            loading={saving}
          >
            <span className="shadow-md border border-kumo-line hover:border hover:rounded-none rounded-lg hover:border-kumo-line gap-1 px-5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95">
              {saving
                ? "Saving..."
                : isEdit
                  ? "Save changes"
                  : "Create task"}
            </span>
          </Button>
        </div>
      </form>
    </Modal>
  );
}
