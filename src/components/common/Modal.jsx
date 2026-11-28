
import { useEffect } from "react";
import { X } from "@phosphor-icons/react";

export default function Modal({ title, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm transition-all duration-200 sm:p-5"
      onMouseDown={(e) =>
        e.target === e.currentTarget && onClose()
      }
    >
      <div
        className="my-auto w-full max-w-md overflow-hidden rounded-2xl border border-kumo-line bg-white shadow-2xl shadow-black/10"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-kumo-line bg-kumo-fill/50 px-5 py-4 sm:px-6">
          <h2 className="min-w-0 text-base font-semibold tracking-tight text-kumo-strong sm:text-lg">
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-kumo-subtle transition-all duration-200 hover:bg-kumo-fill hover:text-kumo-strong hover:shadow-sm active:scale-90"
          >
            <X size={19} weight="bold" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="px-5 py-5 sm:px-6 sm:py-6">
          {children}
        </div>
      </div>
    </div>
  );
}
