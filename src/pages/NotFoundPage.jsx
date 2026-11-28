
import { Link } from "react-router-dom";
import { Button } from "@cloudflare/kumo";
import {
  WarningCircle,
  House,
  ArrowLeft,
  SquaresFour,
} from "@phosphor-icons/react";

export default function NotFoundPage() {
  return (
    <div className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-kumo-fill px-4 py-12">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full border border-kumo-line opacity-60" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full border border-kumo-line opacity-60" />

      <div className="relative z-10 w-full max-w-xl">

        {/* Main card */}
        <div className="overflow-hidden rounded-2xl border border-kumo-line bg-kumo-base shadow-lg">

          {/* 404 header */}
          <div className="border-b border-kumo-line bg-kumo-fill px-6 py-10 text-center sm:py-14">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-kumo-line bg-kumo-base">
              <WarningCircle
                size={36}
                weight="duotone"
                className="text-kumo-default"
              />
            </div>

            <h1 className="text-7xl font-extrabold tracking-tight text-kumo-default sm:text-9xl">
              404
            </h1>

            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-kumo-subtle">
              Page not found
            </p>
          </div>

          {/* Message */}
          <div className="px-6 py-9 text-center sm:px-10">
            <h2 className="text-2xl font-bold tracking-tight text-kumo-default">
              Looks like you're lost
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-kumo-subtle">
              Sorry, we couldn't find the page you're looking for.
              It may have been moved or the URL might be incorrect.
            </p>

            {/* Actions */}
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/" className="inline-flex">
                <Button block>
                  <House size={18} />
                  Back to Dashboard
                </Button>
              </Link>

              <Button
                variant="secondary"
                onClick={() => window.history.back()}
              >
                <ArrowLeft size={18} />
                Go Back
              </Button>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-center gap-2 border-t border-kumo-line bg-kumo-fill px-5 py-4">
            <SquaresFour size={18} weight="duotone" />
            <span className="text-sm font-semibold text-kumo-default">
              Taskflow
            </span>
            <span className="text-xs text-kumo-subtle">
              · Something went wrong?
            </span>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-kumo-subtle">
          © {new Date().getFullYear()} Taskflow. All rights reserved.
        </p>
      </div>
    </div>
  );
}
