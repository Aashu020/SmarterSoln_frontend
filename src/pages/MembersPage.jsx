
import { useEffect, useState } from "react";
import { Button, LayerCard, Badge } from "@cloudflare/kumo";
import {
  UsersThree,
  UserPlus,
  ClipboardText,
  CheckCircle,
  ListChecks,
  X,
  ShieldCheck,
  CaretLeft,
  CaretRight,
  CaretDoubleLeft,
  CaretDoubleRight,
  Trash,
  MagnifyingGlass,
  Eye,
  EyeSlash,
} from "@phosphor-icons/react";

import { useAuth } from "../context/AuthContext.jsx";
import {
  fetchMembers,
  createMember,
  updateMember,
  deleteMember,
} from "../api/members.js";
import ErrorBanner from "../components/common/ErrorBanner.jsx";

const PAGE_SIZE = 10;

const initialForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const initialEditForm = {
  name: "",
  email: "",
};

export default function MembersPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const [showMemberPassword, setShowMemberPassword] = useState(false);
  const [showMemberConfirmPassword, setShowMemberConfirmPassword] = useState(false);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Search
  const [search, setSearch] = useState("");

  // Add member
  const [showAddModal, setShowAddModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [form, setForm] = useState(initialForm);

  // Edit member
  const [editingMember, setEditingMember] = useState(null);
  const [editForm, setEditForm] = useState(initialEditForm);
  const [editSaving, setEditSaving] = useState(false);
  const [editError, setEditError] = useState("");

  // Delete member
  const [deletingMember, setDeletingMember] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Pagination
  const [page, setPage] = useState(1);

  // Load members
  const loadMembers = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetchMembers();

      const result =
        response?.data?.data ??
        response?.data?.members ??
        response?.data ??
        response;

      setMembers(Array.isArray(result) ? result : []);
    } catch (err) {
      setError(
        err.userMessage ||
        err.message ||
        "Unable to load team members."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMembers();
  }, []);

  // Filter members
  const filteredMembers = members.filter((member) => {
    const searchValue = search.trim().toLowerCase();

    return (
      member.name?.toLowerCase().includes(searchValue) ||
      member.email?.toLowerCase().includes(searchValue)
    );
  });

  // Pagination calculations
  const totalPages = Math.max(
    1,
    Math.ceil(filteredMembers.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;

  const currentMembers = filteredMembers.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  const from =
    filteredMembers.length === 0 ? 0 : startIndex + 1;

  const to = Math.min(
    startIndex + PAGE_SIZE,
    filteredMembers.length
  );

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  // Statistics
  const totalMembers = members.length;

  const totalTasks = members.reduce(
    (sum, member) =>
      sum + Number(member.total_tasks ?? member.totalTasks ?? 0),
    0
  );

  const openTasks = members.reduce(
    (sum, member) =>
      sum + Number(member.open_tasks ?? member.openTasks ?? 0),
    0
  );

  const completedTasks = members.reduce(
    (sum, member) =>
      sum +
      Number(
        member.completed_tasks ?? member.completedTasks ?? 0
      ),
    0
  );

  // Add member handlers
  const handleOpenAddMember = () => {
    setShowAddModal(true);
    setFormError("");
    setError("");
    setSuccess("");
    setShowMemberPassword(false);
    setShowMemberConfirmPassword(false);
  };

  const closeAddMember = () => {
    if (saving) return;

    setShowAddModal(false);
    setForm(initialForm);
    setFormError("");
    setShowMemberPassword(false);
    setShowMemberConfirmPassword(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setFormError("");
    setError("");
  };

  const handleCreateMember = async (e) => {
    e.preventDefault();

    setFormError("");
    setSuccess("");

    const name = form.name.trim();
    const email = form.email.trim();

    if (name.length < 2) {
      setFormError("Name must contain at least 2 characters.");
      return;
    }

    if (!email) {
      setFormError("Please enter an email address.");
      return;
    }

    if (form.password.length < 8) {
      setFormError("Password must be at least 8 characters.");
      return;
    }

    if (form.password.length > 72) {
      setFormError("Password cannot exceed 72 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }

    setSaving(true);

    try {
      await createMember({
        name,
        email,
        password: form.password,
      });

      setForm(initialForm);
      setShowAddModal(false);
      setPage(1);
      setSuccess("Team member added successfully.");

      await loadMembers();
    } catch (err) {
      setFormError(
        err.userMessage ||
        err.message ||
        "Unable to create member."
      );
    } finally {
      setSaving(false);
    }
  };

  // Add member form
  const memberFormContent = (
    <form onSubmit={handleCreateMember} className="space-y-5">
      {formError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {formError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-kumo-strong">
            Full Name
          </label>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter full name"
            minLength={2}
            maxLength={100}
            required
            className="h-10 w-full rounded-lg border border-kumo-line bg-kumo-base px-3 text-sm text-kumo-default outline-none transition focus:border-kumo-accent focus:ring-2 focus:ring-kumo-accent/20"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-kumo-strong">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="name@example.com"
            maxLength={255}
            required
            className="h-10 w-full rounded-lg border border-kumo-line bg-kumo-base px-3 text-sm text-kumo-default outline-none transition focus:border-kumo-accent focus:ring-2 focus:ring-kumo-accent/20"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-kumo-strong">
            Password
          </label>

          <div className="relative">
            <input
              type={showMemberPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Minimum 8 characters"
              minLength={8}
              maxLength={72}
              required
              className="h-10 w-full rounded-lg border border-kumo-line bg-kumo-base px-3 pr-11 text-sm text-kumo-default outline-none transition focus:border-kumo-accent focus:ring-2 focus:ring-kumo-accent/20"
            />

            <button
              type="button"
              onClick={() => setShowMemberPassword((prev) => !prev)}
              aria-label={showMemberPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-kumo-subtle transition hover:text-kumo-default"
            >
              {showMemberPassword ? (
                <EyeSlash size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>

          <p className="mt-1 text-xs text-kumo-subtle">
            Password must contain at least 8 characters.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-kumo-strong">
            Confirm Password
          </label>

          <div className="relative">
            <input
              type={showMemberConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter password"
              minLength={8}
              maxLength={72}
              required
              className="h-10 w-full rounded-lg border border-kumo-line bg-kumo-base px-3 pr-11 text-sm text-kumo-default outline-none transition focus:border-kumo-accent focus:ring-2 focus:ring-kumo-accent/20"
            />

            <button
              type="button"
              onClick={() =>
                setShowMemberConfirmPassword((prev) => !prev)
              }
              aria-label={
                showMemberConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-kumo-subtle transition hover:text-kumo-default"
            >
              {showMemberConfirmPassword ? (
                <EyeSlash size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>

          {form.confirmPassword &&
            form.password === form.confirmPassword && (
              <p className="mt-1 flex items-center gap-1 text-xs text-green-600">
                <CheckCircle size={14} />
                Passwords match
              </p>
            )}
        </div>
      </div>

      <div className="flex gap-2 border-t border-kumo-line pt-1 sm:flex-row sm:justify-end pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={closeAddMember}
          disabled={saving}
        >
          <span className="shadow-md border border-kumo-line hover:border hover:rounded-none rounded-lg hover:border-kumo-line gap-1 px-2 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95">

            Cancel
          </span>
        </Button>

        <Button type="submit" disabled={saving}>
          <span className="shadow-md border border-kumo-line hover:border hover:rounded-none rounded-lg hover:border-kumo-line gap-1 px-2 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95">
            {/* <UserPlus size={17} /> */}
            {saving ? "Creating Member..." : "Create Member"}
          </span>
        </Button>
      </div>
    </form>
  );

  // Edit member handler
  const handleUpdateMember = async (e) => {
    e.preventDefault();

    const name = editForm.name.trim();
    const email = editForm.email.trim();

    if (name.length < 2) {
      setEditError("Name must contain at least 2 characters.");
      return;
    }

    if (!email) {
      setEditError("Please enter an email address.");
      return;
    }

    setEditSaving(true);
    setEditError("");

    try {
      await updateMember(editingMember.id, {
        name,
        email,
      });

      setEditingMember(null);
      setEditForm(initialEditForm);
      setSuccess("Team member updated successfully.");

      await loadMembers();
    } catch (err) {
      setEditError(
        err.userMessage ||
        err.message ||
        "Unable to update member."
      );
    } finally {
      setEditSaving(false);
    }
  };

  // Delete member handler
  const handleDeleteMember = async () => {
    if (!deletingMember) return;

    setDeleting(true);
    setError("");
    setSuccess("");

    try {
      await deleteMember(deletingMember.id);

      const deletedName = deletingMember.name;

      setDeletingMember(null);
      setSuccess(`${deletedName} has been deleted successfully.`);

      await loadMembers();
    } catch (err) {
      setDeletingMember(null);

      setError(
        err.userMessage ||
        err.message ||
        "Unable to delete member."
      );
    } finally {
      setDeleting(false);
    }
  };

  const statCards = [
    {
      title: "Total Members",
      value: totalMembers,
      description: "Registered team members",
      icon: UsersThree,
    },
    {
      title: "Total Tasks",
      value: totalTasks,
      description: "Tasks across the team",
      icon: ClipboardText,
    },
    {
      title: "Open Tasks",
      value: openTasks,
      description: "Tasks still in progress",
      icon: ListChecks,
    },
    {
      title: "Completed Tasks",
      value: completedTasks,
      description: "Successfully completed",
      icon: CheckCircle,
    },
  ];

  return (
    <div className="mx-auto max-w-[1600px] space-y-7">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-kumo-line bg-kumo-base p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
            Workspace management
          </p>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-kumo-strong sm:text-3xl">
            Team Members
          </h1>

          <p className="mt-2 text-sm text-kumo-subtle">
            Manage your team members and monitor their task activity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isAdmin && (
            <Button onClick={handleOpenAddMember}>
              <span className="flex w-full items-center justify-between gap-1 rounded-lg border border-kumo-line px-2 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95">
                <UserPlus size={17} />
                Add Member
              </span>
            </Button>
          )}
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <ErrorBanner message={error} onRetry={loadMembers} />
      )}

      {success && (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <CheckCircle size={19} weight="fill" />

          {success}

          <button
            type="button"
            onClick={() => setSuccess("")}
            className="ml-auto"
            aria-label="Dismiss success message"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Team Overview */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-kumo-strong">
              Team Overview
            </h2>

            <p className="mt-1 text-sm text-kumo-subtle">
              An overview of your team's activity.
            </p>
          </div>

          <Badge>Overview</Badge>
        </div>

        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
          {statCards.map((stat) => {
            const Icon = stat.icon;

            return (
              <LayerCard
                key={stat.title}
                className="border border-kumo-line"
              >
                <LayerCard.Primary>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-kumo-subtle">
                        {stat.title}
                      </p>

                      <p className="mt-3 text-3xl font-semibold tracking-tight text-kumo-strong">
                        {loading ? "—" : stat.value}
                      </p>

                      <p className="mt-2 text-xs text-kumo-subtle">
                        {stat.description}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-kumo-line bg-kumo-fill text-kumo-default">
                      <Icon size={23} weight="duotone" />
                    </div>
                  </div>
                </LayerCard.Primary>
              </LayerCard>
            );
          })}
        </div>
      </section>

      {/* Add Member Modal - All Screen Sizes */}
      {isAdmin && showAddModal && (
        <div
          className="fixed inset-0 z-[100] h-full flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              closeAddMember();
            }
          }}
        >
          <div className="max-h-[90vh]  w-full max-w-2xl overflow-y-auto rounded-2xl border border-kumo-line bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-kumo-line bg-kumo-base p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-kumo-line bg-kumo-fill text-kumo-default">
                  <UserPlus size={21} weight="duotone" />
                </div>

                <div>
                  <h2 className="text-base font-semibold text-kumo-strong">
                    Add New Member
                  </h2>

                  <p className="mt-1 text-xs text-kumo-subtle">
                    Create an account for a new team member.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeAddMember}
                disabled={saving}
                aria-label="Close modal"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-kumo-line text-kumo-subtle transition hover:bg-kumo-fill disabled:opacity-50"
              >
                <X size={19} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-5">
              {memberFormContent}
            </div>
          </div>
        </div>
      )}

      {/* Members Table */}
      <LayerCard className="overflow-hidden border border-kumo-line">
        <LayerCard.Secondary>
          <div className="grid w-full grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_auto] lg:grid-cols-[minmax(0,1fr)_minmax(240px,420px)_auto]">
            {/* Heading */}
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-kumo-line bg-kumo-base text-kumo-default">
                <UsersThree size={22} weight="duotone" />
              </div>

              <div className="min-w-0">
                <h2 className="text-base font-semibold text-kumo-strong">
                  All Members
                </h2>

                <p className="mt-1 text-xs text-kumo-subtle">
                  Team members and their task statistics.
                </p>
              </div>
            </div>

            {/* Search Members */}
            <div className="w-full min-w-0 sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
              <div className="relative w-full">
                <MagnifyingGlass
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-kumo-subtle"
                />

                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search members by name or email..."
                  className="h-11 w-full rounded-lg border border-kumo-line bg-kumo-base pl-10 pr-10 text-sm text-kumo-default outline-none transition placeholder:text-kumo-subtle focus:border-kumo-accent focus:ring-2 focus:ring-kumo-accent/20"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setPage(1);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-kumo-subtle transition hover:text-kumo-strong"
                    aria-label="Clear search"
                  >
                    <X size={17} />
                  </button>
                )}
              </div>
            </div>

            {/* Member Count */}
            <div className="flex justify-start sm:col-start-2 sm:row-start-1 sm:justify-end lg:col-start-3 lg:row-start-1">
              <Badge>{members.length} Members</Badge>
            </div>
          </div>
        </LayerCard.Secondary>

        <LayerCard.Primary>
          {loading ? (
            <div className="flex min-h-48 items-center justify-center">
              <div className="flex items-center gap-3 text-sm text-kumo-subtle">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-kumo-line border-t-kumo-default" />
                Loading team members...
              </div>
            </div>
          ) : filteredMembers.length === 0 ? (
            <div className="flex min-h-48 flex-col items-center justify-center px-4 text-center">
              <UsersThree
                size={38}
                weight="duotone"
                className="text-kumo-subtle"
              />

              <h3 className="mt-3 text-base font-semibold text-kumo-strong">
                {search
                  ? "No matching members found"
                  : "No team members found"}
              </h3>

              <p className="mt-1 text-sm text-kumo-subtle">
                {search
                  ? "Try searching with a different name or email."
                  : "Add a member to get started."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-kumo-line bg-kumo-fill">
                    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
                      Member
                    </th>

                    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
                      Role
                    </th>

                    <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
                      Total Tasks
                    </th>

                    <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
                      Open Tasks
                    </th>

                    <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
                      Completed
                    </th>

                    {isAdmin && (
                      <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
                        Actions
                      </th>
                    )}
                  </tr>
                </thead>

                <tbody>
                  {currentMembers.map((member) => {
                    const name = member.name || "Unknown";

                    const initials = name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase();

                    const total =
                      member.total_tasks ?? member.totalTasks ?? 0;

                    const open =
                      member.open_tasks ?? member.openTasks ?? 0;

                    const completed =
                      member.completed_tasks ??
                      member.completedTasks ??
                      0;

                    const isCurrentUser =
                      String(member.id) === String(user?.id);

                    return (
                      <tr
                        key={member.id}
                        className="border-b border-kumo-line last:border-0 transition-colors hover:bg-kumo-fill/50"
                      >
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-kumo-line bg-kumo-fill text-xs font-semibold text-kumo-default">
                              {initials}
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-kumo-strong">
                                {name}

                                {isCurrentUser && (
                                  <span className="ml-2 text-xs font-normal text-kumo-subtle">
                                    (You)
                                  </span>
                                )}
                              </p>

                              <p className="mt-1 truncate text-xs text-kumo-subtle">
                                {member.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          {member.role === "admin" ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                              <ShieldCheck size={14} />
                              Admin
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-full border border-kumo-line bg-kumo-fill px-2.5 py-1 text-xs font-semibold text-kumo-default">
                              Member
                            </span>
                          )}
                        </td>

                        <td className="px-4 py-4 text-center">
                          <span className="inline-flex min-w-9 items-center justify-center rounded-lg border border-kumo-line bg-kumo-fill px-2.5 py-1.5 text-xs font-semibold text-kumo-strong">
                            {total}
                          </span>
                        </td>

                        <td className="px-4 py-4 text-center">
                          <span className="inline-flex min-w-9 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-700">
                            {open}
                          </span>
                        </td>

                        <td className="px-4 py-4 text-center">
                          <span className="inline-flex min-w-9 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700">
                            {completed}
                          </span>
                        </td>

                        {isAdmin && (
                          <td className="px-4 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setDeletingMember(member)
                                }
                                disabled={isCurrentUser}
                                title={
                                  isCurrentUser
                                    ? "You cannot delete your own account"
                                    : "Delete member"
                                }
                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-kumo-line bg-kumo-base text-red-600 transition hover:border-red-300 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                <Trash size={17} weight="bold" />
                              </button>
                            </div>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </LayerCard.Primary>

        {/* Pagination Footer */}
        {!loading && filteredMembers.length > 0 && (
          <div className="flex flex-col gap-4 border-t border-kumo-line bg-kumo-fill px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-center text-xs text-kumo-subtle sm:text-left sm:text-sm">
              Showing{" "}
              <span className="font-semibold text-kumo-strong">
                {from}–{to}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-kumo-strong">
                {filteredMembers.length}
              </span>{" "}
              members
            </p>

            {totalPages > 1 && (
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-end">
                <button
                  type="button"
                  className="flex h-9 items-center justify-center rounded-lg border border-kumo-line bg-kumo-base px-2 text-kumo-default transition hover:bg-kumo-fill disabled:cursor-not-allowed disabled:opacity-40"
                  disabled={currentPage <= 1}
                  onClick={() => setPage(1)}
                  aria-label="First page"
                >
                  <CaretDoubleLeft size={16} weight="bold" />
                </button>

                <button
                  type="button"
                  className="flex h-9 items-center gap-1 rounded-lg border border-kumo-line bg-kumo-base px-3 text-xs font-semibold text-kumo-default transition hover:bg-kumo-fill disabled:cursor-not-allowed disabled:opacity-40"
                  disabled={currentPage <= 1}
                  onClick={() =>
                    setPage((current) => current - 1)
                  }
                >
                  <CaretLeft size={15} weight="bold" />
                  Prev
                </button>

                <div className="flex h-9 min-w-16 items-center justify-center rounded-lg border border-kumo-line bg-kumo-base px-3 text-xs font-semibold text-kumo-strong">
                  {currentPage} / {totalPages}
                </div>

                <button
                  type="button"
                  className="flex h-9 items-center gap-1 rounded-lg border border-kumo-line bg-kumo-base px-3 text-xs font-semibold text-kumo-default transition hover:bg-kumo-fill disabled:cursor-not-allowed disabled:opacity-40"
                  disabled={currentPage >= totalPages}
                  onClick={() =>
                    setPage((current) => current + 1)
                  }
                >
                  Next
                  <CaretRight size={15} weight="bold" />
                </button>

                <button
                  type="button"
                  className="flex h-9 items-center justify-center rounded-lg border border-kumo-line bg-kumo-base px-2 text-kumo-default transition hover:bg-kumo-fill disabled:cursor-not-allowed disabled:opacity-40"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage(totalPages)}
                  aria-label="Last page"
                >
                  <CaretDoubleRight size={16} weight="bold" />
                </button>
              </div>
            )}
          </div>
        )}
      </LayerCard>

      {/* Edit Member Modal */}
      {isAdmin && editingMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(e) => {
            if (
              e.target === e.currentTarget &&
              !editSaving
            ) {
              setEditingMember(null);
            }
          }}
        >
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isAdmin && deletingMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl border border-kumo-line bg-white p-5 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <Trash size={22} weight="duotone" />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-kumo-strong">
                  Delete Member
                </h2>

                <p className="mt-2 text-sm leading-6 text-kumo-subtle">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-kumo-strong">
                    {deletingMember.name}
                  </span>
                  ? This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setDeletingMember(null)}
                disabled={deleting}
              >
                <span className="flex w-full items-center justify-between gap-1 rounded-lg border border-kumo-line px-2 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95">
                  Cancel
                </span>
              </Button>

              <Button
                type="button"
                onClick={handleDeleteMember}
                disabled={deleting}
              >
                <span className="flex w-full items-center justify-between gap-1 rounded-lg border border-kumo-line px-2 py-2 text-red-500 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95">
                  <Trash size={17} />
                  {deleting ? "Deleting..." : "Delete Member"}
                </span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
