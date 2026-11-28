
import { ClipboardText } from "@phosphor-icons/react";

export default function EmptyState({ title, text, action }) {
  return (
    <div className="flex min-h-[20vh] flex-col items-center justify-center px-4 text-center sm:px-6">
      {/* Icon */}
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-kumo-line bg-kumo-fill text-kumo-subtle">
        <ClipboardText size={34} weight="duotone" />
      </div>

      {/* Content */}
      <div className="max-w-md">
        <h3 className="text-base font-semibold tracking-tight text-kumo-strong sm:text-lg">
          {title}
        </h3>

        {text && (
          <p className="mt-2 text-sm leading-6 text-kumo-subtle">
            {text}
          </p>
        )}
      </div>

      {/* Action */}
      {action && (
        <div className="mt-6 flex w-full justify-center sm:w-auto">
          {action}
        </div>
      )}
    </div>
  );
}
