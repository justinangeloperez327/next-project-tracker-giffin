import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getProjects } from "@/lib/projects";
import { categories, currency } from "@/lib/project-types";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import {
  ArrowRight,
  Banknote,
  Building2,
  ChevronRight,
  FolderKanban,
  FolderOpen,
  Plus,
} from "lucide-react";
export default async function Dashboard() {
  const user = await requireUser();
  const projects = await getProjects(user.id);
  const total = projects.reduce((s, p) => s + Number(p.contract_price), 0);
  const stats = [
    { label: "Total projects", value: projects.length, icon: FolderKanban },
    {
      label: "Contract value",
      value: currency(total),
      icon: Banknote,
      wide: true,
    },
    {
      label: "Clients",
      value: new Set(projects.map((p) => p.client)).size,
      icon: Building2,
    },
  ];
  return (
    <>
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="Your projects, at a glance."
        actions={
          <Button asChild variant="outline">
            <Link href="/projects">
              View projects
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Button>
        }
      />
      <section
        aria-label="Project summary"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 mb-4"
      >
        {stats.map(({ label, value, icon: Icon, wide }) => (
          <div
            className={`panel p-4 sm:p-5 ${wide ? "col-span-2 order-first sm:col-span-1 sm:order-none" : ""}`}
            key={label}
          >
            <div className="flex items-center justify-between gap-3">
              <p className="muted text-[13px] font-medium">{label}</p>
              <span className="icon-chip" aria-hidden="true">
                <Icon size={16} strokeWidth={1.7} />
              </span>
            </div>
            <p className="text-xl sm:text-2xl font-semibold tracking-tight mt-2 sm:mt-3 break-words tabular-nums">
              {value}
            </p>
          </div>
        ))}
      </section>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <section className="panel p-5 md:p-6">
          <h2>Projects by category</h2>
          <p className="muted text-[13px] mt-0.5 mb-6">
            Across your project register
          </p>
          <ul className="grid gap-5">
            {categories.map((c) => {
              const count = projects.filter((p) => p.category === c).length;
              const share = projects.length
                ? Math.round((count / projects.length) * 100)
                : 0;
              return (
                <li key={c}>
                  <div className="flex items-baseline justify-between text-[13.5px] mb-2">
                    <span className="font-medium">{c}</span>
                    <span className="muted tabular-nums text-[13px]">
                      {count}
                      <span className="ml-2 text-xs">{share}%</span>
                    </span>
                  </div>
                  <div className="bar" aria-hidden="true">
                    <div style={{ width: `${share}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
        <section className="panel overflow-hidden">
          <div className="flex items-center justify-between gap-4 px-5 md:px-6 pt-5 md:pt-6 pb-3">
            <div>
              <h2>Recently added</h2>
              <p className="muted text-[13px] mt-0.5">Latest projects</p>
            </div>
            {projects.length > 0 && (
              <Link
                href="/projects"
                className="text-[13px] font-medium text-primary hover:underline underline-offset-4"
              >
                See all
              </Link>
            )}
          </div>
          {projects.length ? (
            <ul className="px-2 pb-2">
              {projects.slice(0, 5).map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/projects/${p.id}`}
                    className="group flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-surface-subtle"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-[13.5px] truncate group-hover:text-primary">
                        {p.project_name}
                      </p>
                      <p className="ref mt-0.5 truncate">
                        {p.so_no} · {p.jo_no} · {p.client}
                      </p>
                    </div>
                    <div className="hidden sm:flex flex-col items-end gap-1">
                      <p className="text-[13px] font-medium tabular-nums">
                        {currency(p.contract_price)}
                      </p>
                      <span className="badge">{p.category}</span>
                    </div>
                    <ChevronRight
                      size={16}
                      className="muted shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={FolderOpen}
              title="No projects yet"
              description="Start with a project. Its tracker will be ready when you are."
              action={
                <Button asChild>
                  <Link href="/projects">
                    <Plus size={15} aria-hidden="true" />
                    Add your first project
                  </Link>
                </Button>
              }
            />
          )}
        </section>
      </div>
    </>
  );
}
