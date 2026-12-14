import Link from "next/link";
import { LogOut } from "lucide-react";
import { requireUser, isAuthEnabled } from "@/lib/auth";
import { WorkspaceNav } from "@/components/workspace-nav";
import { ThemeToggle } from "@/components/theme";
import { logout } from "@/app/actions";
import { Button } from "@/components/ui/button";
export const dynamic = "force-dynamic";
export default async function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();
  const initials =
    user.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "G";
  return (
    <div className="min-h-screen md:grid md:grid-cols-[232px_minmax(0,1fr)] md:bg-[linear-gradient(to_right,var(--sidebar)_231px,var(--border)_231px,var(--border)_232px,transparent_232px)]">
      <aside className="workspace-sidebar sticky top-0 z-30 flex items-center justify-between gap-3 border-b px-4 py-2.5 md:h-screen md:flex-col md:items-stretch md:justify-start md:border-b-0 md:border-r md:px-3 md:py-5">
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5 rounded-lg px-1 md:px-2 md:mb-6"
        >
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground text-sm font-semibold"
          >
            G
          </span>
          <span className="leading-tight">
            <strong className="block text-[13.5px] font-semibold tracking-[.06em]">
              GIFFIN
            </strong>
            <span className="block text-xs muted">Project tracker</span>
          </span>
        </Link>
        <WorkspaceNav />
        <div className="flex items-center gap-1 md:mt-auto md:gap-2 md:border-t md:pt-4 md:px-1">
          <span
            aria-hidden="true"
            className="hidden md:grid h-8 w-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold text-secondary"
          >
            {initials}
          </span>
          <span className="hidden md:block min-w-0 flex-1">
            <span className="block truncate text-[13px] font-medium">
              {user.name}
            </span>
            <span className="block truncate text-xs muted">Workspace</span>
          </span>
          <ThemeToggle />
          {isAuthEnabled() && (
            <form action={logout}>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOut size={16} aria-hidden="true" />
              </Button>
            </form>
          )}
        </div>
      </aside>
      <main
        id="main"
        className="min-w-0 w-full max-w-[1200px] mx-auto px-4 pt-6 pb-28 sm:px-6 md:px-10 md:pt-10 md:pb-12"
      >
        {children}
      </main>
    </div>
  );
}
