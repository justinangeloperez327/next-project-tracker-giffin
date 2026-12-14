import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getProjects } from "@/lib/projects";
import { categories, currency } from "@/lib/project-types";
import { PageHeader } from "@/components/page-header";
import { Building2, Fence, BusFront, Zap, type LucideIcon } from "lucide-react";
const icons: Record<string, LucideIcon> = {
  Substation: Zap,
  Guardrail: Fence,
  Handrail: Building2,
  "Bus Shelters": BusFront,
};
export default async function Categories() {
  const user = await requireUser();
  const projects = await getProjects(user.id);
  return (
    <>
      <PageHeader
        eyebrow="Project classification"
        title="Categories"
        description="The four work categories used in your project register."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {categories.map((c) => {
          const rows = projects.filter((p) => p.category === c);
          const Icon = icons[c] ?? Building2;
          return (
            <section key={c} className="panel p-5 md:p-6">
              <div className="flex items-center gap-3">
                <span className="icon-chip" aria-hidden="true">
                  <Icon size={16} strokeWidth={1.7} />
                </span>
                <h2>{c}</h2>
              </div>
              <dl className="grid grid-cols-2 gap-4 mt-5">
                <div>
                  <dt className="muted text-xs font-medium">Projects</dt>
                  <dd className="text-xl font-semibold tabular-nums mt-1">
                    {rows.length}
                  </dd>
                </div>
                <div>
                  <dt className="muted text-xs font-medium">Contract value</dt>
                  <dd className="text-xl font-semibold tabular-nums mt-1 break-words">
                    {currency(
                      rows.reduce((s, p) => s + Number(p.contract_price), 0),
                    )}
                  </dd>
                </div>
              </dl>
              {rows.length > 0 && (
                <ul className="mt-5 border-t pt-3 grid gap-1">
                  {rows.slice(0, 3).map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/projects/${p.id}`}
                        className="block truncate rounded-md py-1 text-[13px] muted hover:text-primary"
                      >
                        {p.project_name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
