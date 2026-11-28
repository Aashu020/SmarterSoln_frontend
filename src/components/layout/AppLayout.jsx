
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

const navigation = [
  {
    label: "Dashboard",
    path: "/",
    end: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="8" height="8" rx="1.5" />
        <rect x="13" y="3" width="8" height="5" rx="1.5" />
        <rect x="13" y="10" width="8" height="11" rx="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" />
      </svg>
    ),
  },
  {
    label: "Tasks",
    path: "/tasks",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2.5" />
        <path d="m7 8 1.5 1.5L11 7" />
        <path d="M13 8h4" />
        <path d="m7 15 1.5 1.5L11 14" />
        <path d="M13 15h4" />
      </svg>
    ),
  },
  {
    label: "Team Members",
    path: "/members",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: "Account",
    path: "/account",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
      </svg>
    ),
  },
];

export default function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navLinkClass = ({ isActive }) =>
    `group relative flex shrink-0 items-center gap-2.5 rounded-lg px-3.5 py-3 text-sm font-medium transition-all duration-200 md:gap-3 ${isActive
      ? "bg-kumo-fill text-kumo-strong shadow-sm"
      : "text-kumo-subtle hover:bg-kumo-fill hover:text-kumo-default"
    }`;

  const SidebarToggle = () => (
    <button
      type="button"
      onClick={() => setIsSidebarOpen((prev) => !prev)}
      aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
      aria-expanded={isSidebarOpen}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-kumo-base text-kumo-default transition-all duration-200 hover:bg-kumo-fill active:scale-95"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        {isSidebarOpen ? (
          <>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M9 4v16" />
            <path d="m15 9-3 3 3 3" />
          </>
        ) : (
          <>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M9 4v16" />
            <path d="m13 9 3 3-3 3" />
          </>
        )}
      </svg>
    </button>
  );

  return (
    <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-[1600px] flex-col bg-kumo-base md:flex-row">

      {/* Sidebar / Mobile Navigation */}
      <aside
        className={`flex w-full shrink-0 flex-col border-b border-kumo-line bg-kumo-base p-3 md:sticky md:top-16 md:h-[calc(100vh-64px)] md:w-55 lg:w-64 md:overflow-y-auto md:border-b-0 md:border-r md:p-5 ${isSidebarOpen ? "md:flex" : "md:hidden"
          }`}
      >
        {/* Workspace Header - Desktop */}
        <div className="mb-5 hidden items-center justify-between gap-2 px-1 md:flex md:py-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-kumo-subtle">
              Workspace
            </p>
            <p className="mt-1 text-xs text-kumo-subtle">
              Navigate your workspace
            </p>
          </div>

          <SidebarToggle />
        </div>

        {/* Navigation */}
        <nav className="flex w-full flex-row gap-2 overflow-x-auto pb-1 md:flex-col md:gap-2 md:overflow-visible md:pb-0" style={{ scrollbarWidth: "none" }}>
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={navLinkClass}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <>
                      <span className="absolute bottom-1 left-2 right-2 h-[2px] rounded-full bg-kumo-strong md:bottom-2 md:left-0 md:right-auto md:top-2 md:h-auto md:w-[3px]" />
                    </>
                  )}

                  <span className="h-5 w-5 shrink-0">
                    {item.icon}
                  </span>

                  <span className="whitespace-nowrap">
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Workspace Information - Desktop */}
        <div className="mt-auto hidden flex-col gap-1 pt-6 md:flex">

          <div className="mt-8 rounded-xl border border-kumo-line bg-kumo-fill p-4">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg border border-kumo-line bg-kumo-base text-kumo-default">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M12 3 3 8l9 5 9-5-9-5Z" />
                <path d="m3 12 9 5 9-5" />
                <path d="m3 16 9 5 9-5" />
              </svg>
            </div>

            <p className="text-sm font-semibold text-kumo-strong">
              Taskflow Workspace
            </p>

            <p className="mt-1.5 text-xs leading-5 text-kumo-subtle">
              Manage your tasks and collaborate with your team in one place.
            </p>
          </div>

          <div className="border-t border-kumo-line px-3 pt-4">
            <p className="text-[11px] text-kumo-subtle">
              Taskflow Workspace
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-64px)] min-w-0 w-full flex-1 px-3 py-5 sm:px-5 sm:py-6 lg:px-8 lg:py-8">

        {/* Reopen Sidebar - Desktop Only */}
        {!isSidebarOpen && (
          <div className="mb-5 hidden md:block">
            <SidebarToggle />
          </div>
        )}

        <Outlet />
      </main>
    </div>
  );
}
