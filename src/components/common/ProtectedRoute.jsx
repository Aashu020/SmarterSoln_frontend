
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { SquaresFour } from "@phosphor-icons/react";

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-kumo-fill px-4">
        <div className="w-full max-w-sm rounded-2xl border border-kumo-line bg-kumo-base p-8 text-center shadow-sm">
          {/* Logo */}
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-kumo-line bg-kumo-fill text-kumo-default">
            <SquaresFour size={30} weight="duotone" />
          </div>

          {/* Branding */}
          <h2 className="mt-5 text-lg font-semibold text-kumo-strong">
            Taskflow
          </h2>

          <p className="mt-2 text-sm text-kumo-subtle">
            Checking your authentication...
          </p>

          {/* Loading Spinner */}
          <div className="mx-auto mt-6 h-7 w-7 animate-spin rounded-full border-[3px] border-kumo-line border-t-kumo-strong" />

          <p className="mt-5 text-xs text-kumo-subtle">
            Please wait while we securely verify your session.
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
