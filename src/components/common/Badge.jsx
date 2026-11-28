
import {
  STATUS_OPTIONS,
  PRIORITY_OPTIONS,
  labelOf,
} from "../../utils/constants.js";

export const StatusBadge = ({ value }) => {
  const styles = {
    todo: {
      container: "border-slate-200 bg-slate-50 text-slate-700",
      dot: "bg-slate-400",
    },
    in_progress: {
      container: "border-blue-200 bg-blue-50 text-blue-700",
      dot: "bg-blue-500",
    },
    completed: {
      container: "border-emerald-200 bg-emerald-50 text-emerald-700",
      dot: "bg-emerald-500",
    },
  };

  const current = styles[value] || styles.todo;

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide transition-colors duration-200 ${current.container}`}
    >
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${current.dot}`} />
      {labelOf(STATUS_OPTIONS, value)}
    </span>
  );
};

export const PriorityBadge = ({ value }) => {
  const styles = {
    low: {
      container: "border-slate-200 bg-slate-50 text-slate-600",
      dot: "bg-slate-400",
    },
    medium: {
      container: "border-amber-200 bg-amber-50 text-amber-700",
      dot: "bg-amber-500",
    },
    high: {
      container: "border-red-200 bg-red-50 text-red-700",
      dot: "bg-red-500",
    },
  };

  const current = styles[value] || styles.medium;

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide transition-colors duration-200 ${current.container}`}
    >
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${current.dot}`} />
      {labelOf(PRIORITY_OPTIONS, value)}
    </span>
  );
};
