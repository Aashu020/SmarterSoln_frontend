
import { Button, LayerCard } from "@cloudflare/kumo";
import { UsersThree, UserPlus, ArrowClockwise } from "@phosphor-icons/react";

import useMembers from "../hooks/useMembers.js";
import PageHeader from "../components/layout/PageHeader.jsx";
import MemberList from "../components/team/MemberList.jsx";
import MemberForm from "../components/team/MemberForm.jsx";
import ErrorBanner from "../components/common/ErrorBanner.jsx";
import EmptyState from "../components/common/EmptyState.jsx";

export default function TeamPage() {
  const { members, loading, error, reload } = useMembers();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Team"
        subtitle="Manage your team members and see who is working on what."
      />

      <LayerCard>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-kumo-fill text-kumo-default">
              <UserPlus size={21} weight="duotone" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-kumo-default">
                Add a team member
              </h2>
              <p className="text-sm text-kumo-subtle">
                Invite someone to collaborate on tasks.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <MemberForm onCreated={reload} />
        </div>
      </LayerCard>

      <ErrorBanner message={error} onRetry={reload} />

      <LayerCard>
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-kumo-fill text-kumo-default">
              <UsersThree size={21} weight="duotone" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-kumo-default">
                Team members
              </h2>
              <p className="text-sm text-kumo-subtle">
                {members.length} {members.length === 1 ? "member" : "members"} in your workspace
              </p>
            </div>
          </div>

          <Button variant="secondary" onClick={reload} disabled={loading}>
            <ArrowClockwise size={16} />
            Refresh
          </Button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-10">
            <p className="text-sm text-kumo-subtle">Loading team members...</p>
          </div>
        ) : members.length === 0 ? (
          <EmptyState
            title="No team members yet"
            text="Add someone above to start assigning tasks."
          />
        ) : (
          <MemberList members={members} />
        )}
      </LayerCard>
    </div>
  );
}
