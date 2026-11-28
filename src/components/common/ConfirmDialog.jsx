
import { WarningCircle, X, Trash } from "@phosphor-icons/react";
import Modal from "./Modal.jsx";

export default function ConfirmDialog({
  title,
  message,
  confirmLabel = "Delete",
  busy,
  onConfirm,
  onCancel,
}) {
  return (
    <Modal title={title} onClose={onCancel}>
      <div className="space-y-6">
        {/* Confirmation Content */}
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-kumo-line bg-kumo-fill text-red-600">
            <WarningCircle size={25} weight="duotone" />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-kumo-strong">
              Are you sure?
            </h3>

            <p className="mt-1.5 text-sm leading-6 text-kumo-subtle">
              {message}
            </p>

            <p className="mt-2 text-xs text-red-600">
              This action cannot be undone.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-2 border-t border-kumo-line pt-4 sm:flex-row sm:justify-end sm:gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-kumo-line bg-kumo-base px-4 text-sm font-medium text-kumo-default transition-all duration-200 hover:bg-kumo-fill hover:shadow-sm active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={16} />
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-red-700 bg-red-600 px-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-md active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
          >
            <Trash
              size={16}
              weight="bold"
              className="transition-transform duration-200 group-hover:scale-110"
            />
            {busy ? "Deleting..." : confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
}
