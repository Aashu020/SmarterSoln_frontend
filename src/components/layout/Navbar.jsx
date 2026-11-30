
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import AppLayout from "./AppLayout.jsx";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    logout();
    setShowProfile(false);
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-kumo-fill pt-16">
      {/* Fixed Top Navbar */}
      <header className="fixed left-0 right-0 top-0 z-50 h-16 border-b border-kumo-line bg-kumo-base/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Brand */}
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-kumo-strong text-white shadow-sm">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="black"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
              >
                <path d="m5 12 4 4L19 6" />
                <path d="M19 12v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" />
              </svg>
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-lg font-bold tracking-tight text-kumo-strong sm:text-xl">
                Taskflow
              </h1>
              <p className="hidden text-[11px] font-medium text-kumo-subtle sm:block">
                Team task management
              </p>
            </div>
          </div>

          {/* Profile Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShowProfile(true)}
            onMouseLeave={() => setShowProfile(false)}
          >
            <button
              type="button"
              onClick={() => setShowProfile((prev) => !prev)}
              className={`flex items-center gap-2 rounded-xl border p-1.5 pr-2.5 transition-all duration-200 ${
                showProfile
                  ? "border-kumo-line bg-kumo-fill"
                  : "border-transparent hover:border-kumo-line hover:bg-kumo-fill"
              }`}
              aria-label="User profile"
              aria-expanded={showProfile}
              aria-haspopup="true"
            >
              {/* Avatar */}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-kumo-fill text-kumo-default">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                </svg>
              </div>

              <div className="hidden max-w-[130px] text-left sm:block">
                <p className="truncate text-xs font-semibold text-kumo-strong">
                  {user?.name || "User"}
                </p>
                <p className="text-[10px] capitalize text-kumo-subtle">
                  {user?.role || "Member"}
                </p>
              </div>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`hidden h-4 w-4 text-kumo-subtle transition-transform duration-200 sm:block ${
                  showProfile ? "rotate-180" : ""
                }`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {/* Dropdown */}
            {showProfile && (
              <div className="absolute right-0 top-full z-50 w-[min(280px,calc(100vw-24px))] pt-2">
                <div className="overflow-hidden rounded-xl border border-kumo-line bg-white shadow-xl shadow-black/10">

                  {/* User Details */}
                  <div className="border-b border-kumo-line bg-kumo-fill/60 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-kumo-line bg-kumo-base text-kumo-default">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-5 w-5"
                        >
                          <circle cx="12" cy="8" r="4" />
                          <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                        </svg>
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-kumo-strong">
                          {user?.name || "User"}
                        </p>
                        <p className="truncate text-xs text-kumo-subtle">
                          {user?.email || ""}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-kumo-line bg-kumo-base px-2.5 py-1 text-[11px] font-semibold capitalize text-kumo-default">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {user?.role || "Member"}
                      </span>
                    </div>
                  </div>

                  {/* Logout */}
                  <div className="p-2">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition-all duration-200 hover:bg-red-50 active:scale-[0.98]"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 transition-colors group-hover:bg-red-100">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-[18px] w-[18px]"
                        >
                          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                          <path d="m16 17 5-5-5-5" />
                          <path d="M21 12H9" />
                        </svg>
                      </span>

                      <span>Logout</span>

                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="ml-auto h-4 w-4 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Sidebar + Page Content */}
      <AppLayout />
    </div>
  );
}
