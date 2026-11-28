
import { useEffect, useState } from "react";
import {
  Badge,
  Button,
  LayerCard,
  Loader,
  Meter,
} from "@cloudflare/kumo";

import {
  ClipboardText,
  ListDashes,
  Timer,
  CheckCircle,
  CalendarBlank,
  UserCircle,
  Confetti,
  WarningCircle,
  ArrowClockwise,
  ClockCountdown,
} from "@phosphor-icons/react";

import { fetchDashboardStats } from "../api/dashboard.js";

const STAT_CARDS = [
  {
    key: "total",
    label: "Total Tasks",
    Icon: ClipboardText,
    color: "text-kumo-info",
    background: "bg-kumo-info-tint",
  },
  {
    key: "todo",
    label: "To Do",
    Icon: ListDashes,
    color: "text-kumo-subtle",
    background: "bg-kumo-fill",
  },
  {
    key: "in_progress",
    label: "In Progress",
    Icon: Timer,
    color: "text-kumo-warning",
    background: "bg-kumo-warning-tint",
  },
  {
    key: "completed",
    label: "Completed",
    Icon: CheckCircle,
    color: "text-kumo-success",
    background: "bg-kumo-success-tint",
  },
];

const BREAKDOWN = [
  { key: "todo", label: "To Do", dot: "bg-kumo-fill-hover" },
  { key: "in_progress", label: "In Progress", dot: "bg-kumo-warning" },
  { key: "completed", label: "Completed", dot: "bg-kumo-success" },
];

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStats = async () => {
    try {
      setError("");
      setLoading(true);

      const data = await fetchDashboardStats();
      setStats(data);
    } catch (err) {
      setError(err.userMessage || "Unable to load dashboard.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const values = {
    total: stats?.total || 0,
    todo: stats?.byStatus?.todo || 0,
    in_progress: stats?.byStatus?.in_progress || 0,
    completed: stats?.byStatus?.completed || 0,
  };

  const completion =
    values.total > 0
      ? Math.round((values.completed / values.total) * 100)
      : 0;

  const overdueTasks = stats?.overdueTasks || [];
  const overdueCount = stats?.overdueCount ?? overdueTasks.length;

  if (loading) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center gap-3">
        <Loader size="lg" />
        <p className="text-sm text-kumo-subtle">
          Loading your dashboard...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <LayerCard className="border border-kumo-danger p-6">
        <div className="flex flex-col items-center gap-3 py-6 text-center">
          <WarningCircle
            size={36}
            weight="duotone"
            className="text-kumo-danger"
          />

          <h2 className="text-lg font-semibold text-kumo-strong">
            Unable to load dashboard
          </h2>

          <p className="text-sm text-kumo-subtle">{error}</p>

          <Button variant="secondary" onClick={loadStats}>
            <ArrowClockwise size={16} />
            Retry
          </Button>
        </div>
      </LayerCard>
    );
  }

  return (
    <div className="mx-auto max-w-[1600px] space-y-8">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-kumo-line pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-kumo-subtle">
            Workspace overview
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-kumo-strong">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-kumo-subtle">
            Monitor task activity and track your team's progress.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-base font-semibold text-kumo-strong">
            Task overview
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {STAT_CARDS.map(({ key, label, Icon, color, background }) => (
            <LayerCard
              key={key}
              className="border border-kumo-line p-5 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-kumo-subtle">
                  {label}
                </span>

                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${background} ${color}`}
                >
                  <Icon size={21} weight="duotone" />
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between">
                <span className="text-3xl font-semibold tracking-tight text-kumo-strong">
                  {values[key]}
                </span>

                <span className="text-xs text-kumo-subtle">
                  Tasks
                </span>
              </div>
            </LayerCard>
          ))}
        </div>
      </section>

      {/* Main dashboard */}
      <section className="grid grid-cols-1 items-start gap-5 xl:grid-cols-3">

        {/* Progress */}
        <LayerCard className="border border-kumo-line xl:col-span-2">
          <LayerCard.Secondary>
            <div>
              <h2 className="text-base font-semibold text-kumo-strong">
                Task progress
              </h2>
              <p className="mt-1 text-xs font-normal text-kumo-subtle">
                Completion status across your workspace.
              </p>
            </div>
          </LayerCard.Secondary>

          <LayerCard.Primary>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm text-kumo-subtle">
                  Overall completion
                </p>

                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-5xl font-semibold tracking-tight text-kumo-strong">
                    {completion}%
                  </span>
                  <span className="text-sm text-kumo-subtle">
                    completed
                  </span>
                </div>
              </div>

              <div className="text-sm text-kumo-subtle sm:text-right">
                <p className="font-medium text-kumo-strong">
                  {values.completed} / {values.total}
                </p>
                <p>Tasks completed</p>
              </div>
            </div>

            <div className="mt-6">
              <Meter
                label="Task completion"
                value={completion}
                showValue={false}
              />
            </div>

            <div className="mt-7 grid grid-cols-3 divide-x divide-kumo-line border-t border-kumo-line pt-6">
              {BREAKDOWN.map((item) => (
                <div key={item.key} className="px-2 first:pl-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${item.dot}`}
                    />
                    <span className="text-xs text-kumo-subtle">
                      {item.label}
                    </span>
                  </div>

                  <p className="mt-3 text-2xl font-semibold text-kumo-strong">
                    {values[item.key]}
                  </p>
                </div>
              ))}
            </div>
          </LayerCard.Primary>
        </LayerCard>

        {/* Overdue summary */}
        <LayerCard className="w-full border border-kumo-line">
          <LayerCard.Secondary>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-kumo-danger-tint text-kumo-danger">
                <WarningCircle size={20} weight="duotone" />
              </div>

              <div>
                <h2 className="text-base font-semibold text-kumo-strong">
                  Overdue tasks
                </h2>
                <p className="mt-1 text-xs font-normal text-kumo-subtle">
                  Tasks requiring attention.
                </p>
              </div>
            </div>
          </LayerCard.Secondary>

          <LayerCard.Primary>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-kumo-subtle">
                  Total overdue
                </p>

                <p className="mt-2 text-4xl font-semibold tracking-tight text-kumo-strong">
                  {overdueCount}
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-kumo-danger-tint text-kumo-danger">
                <ClockCountdown size={28} weight="duotone" />
              </div>
            </div>

            <div className="mt-5 border-t border-kumo-line pt-4">
              <p className="text-xs text-kumo-subtle">
                {overdueCount > 0
                  ? "These tasks are past their due date and need attention."
                  : "Great work! There are no overdue tasks."}
              </p>
            </div>
          </LayerCard.Primary>
        </LayerCard>
      </section>

      {/* Overdue tasks list */}
      <section>
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-semibold text-kumo-strong">
                Overdue task list
              </h2>

              <Badge variant="destructive">
                {overdueCount} Overdue
              </Badge>
            </div>

            <p className="mt-1 text-sm text-kumo-subtle">
              Review and follow up on tasks that have passed their due date.
            </p>
          </div>
        </div>

        {overdueTasks.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {overdueTasks.map((task) => (
              <LayerCard
                key={task.id}
                className="border border-kumo-line transition-shadow hover:shadow-md"
              >
                <LayerCard.Primary>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="break-words text-sm font-semibold text-kumo-strong">
                        {task.title}
                      </p>

                      <div className="mt-3 flex items-center gap-2 text-xs text-kumo-danger">
                        <CalendarBlank size={15} />
                        <span>
                          Due:{" "}
                          {task.dueDate
                            ? new Date(
                                `${task.dueDate}T00:00:00`
                              ).toLocaleDateString()
                            : "Not specified"}
                        </span>
                      </div>
                    </div>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-kumo-danger-tint text-kumo-danger">
                      <WarningCircle size={19} weight="duotone" />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-kumo-line pt-3">
                    <div className="flex min-w-0 items-center gap-2 text-xs text-kumo-subtle">
                      <UserCircle size={16} />
                      <span className="truncate">
                        {task.assigneeName || "Unassigned"}
                      </span>
                    </div>

                    <Badge variant="destructive">
                      Overdue
                    </Badge>
                  </div>
                </LayerCard.Primary>
              </LayerCard>
            ))}
          </div>
        ) : (
          <LayerCard className="border border-kumo-line">
            <LayerCard.Primary>
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-kumo-success-tint text-kumo-success">
                  <Confetti size={28} weight="duotone" />
                </div>

                <p className="mt-4 text-sm font-semibold text-kumo-strong">
                  No overdue tasks
                </p>

                <p className="mt-1 text-xs text-kumo-subtle">
                  Everything is on track. Keep up the good work!
                </p>
              </div>
            </LayerCard.Primary>
          </LayerCard>
        )}
      </section>
    </div>
  );
}
