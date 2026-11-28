
import { useEffect, useState } from "react";
import {
  WarningCircle,
  ArrowClockwise,
  X,
} from "@phosphor-icons/react";

export default function ErrorBanner({ message, onRetry }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (message) {
      setVisible(true);
    }
  }, [message]);

  if (!message || !visible) return null;

  return (
    <div
      className="flex w-full flex-col gap-3 rounded-xl border border-red-200 bg-red-50/70 p-3.5 transition-all duration-200 sm:flex-row sm:items-center sm:justify-between sm:p-4"
      role="alert"
    >
      {/* Error Message */}
      <div className="flex min-w-0 items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-200 bg-white text-red-600">
          <WarningCircle size={21} weight="duotone" />
        </div>

        <div className="min-w-0 flex-1 pt-0.5">
          <p className="text-sm font-semibold text-red-800">
            Something went wrong
          </p>

          <p className="mt-1 break-words text-sm leading-5 text-red-700">
            {message}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center justify-end gap-2 sm:pl-3">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="group inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-3.5 text-xs font-semibold text-red-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-100 hover:shadow-md active:translate-y-0 active:scale-95"
          >
            <ArrowClockwise
              size={15}
              weight="bold"
              className="transition-transform duration-300 group-hover:rotate-180"
            />
            Retry
          </button>
        )}

        <button
          type="button"
          onClick={() => setVisible(false)}
          title="Dismiss"
          aria-label="Close error message"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-red-600 transition-all duration-200 hover:bg-red-100 hover:text-red-800 active:scale-90"
        >
          <X size={18} weight="bold" />
        </button>
      </div>
    </div>
  );
}
