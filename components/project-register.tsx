"use client";
import Link from "next/link";
import { useState, useActionState, useRef, useEffect } from "react";
import { saveProject } from "@/app/actions";
import { categories, currency, type Project } from "@/lib/project-types";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { PageHeader } from "./page-header";
import { EmptyState } from "./empty-state";
import { ChevronRight, FolderPlus, Plus, Search, SearchX, X } from "lucide-react";
export function ProjectRegister({ projects }: { projects: Project[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(saveProject, {});
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.success) form.current?.reset();
  }, [state]);
  const rows = projects.filter(
    (p) =>
      (!category || p.category === category) &&
      [p.so_no, p.jo_no, p.project_name, p.client].some((v) =>
        v.toLowerCase().includes(search.toLowerCase()),
      ),
  );
  return (
    <>
      <PageHeader
        eyebrow="Project register"
        title="Projects"
        description="References, clients, and contract values in one place."
        actions={
          <Button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            variant={open ? "outline" : "default"}
          >
            {open ? (
              <X size={15} aria-hidden="true" />
            ) : (
              <Plus size={15} aria-hidden="true" />
            )}
            {open ? "Close form" : "Add project"}
          </Button>
        }
      />
      {open && (
        <form ref={form} action={action} className="panel mb-6">
          <div className="border-b px-5 py-4 md:px-6">
            <h2>New project</h2>
            <p className="muted text-[13px] mt-0.5">
              All fields are required. You can add tracker details after it
              is created.
            </p>
          </div>
          <div className="grid gap-4 p-5 md:p-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["so", "SO No"],
              ["jo", "JO No"],
              ["name", "Project name"],
              ["client", "Client"],
            ].map(([name, label]) => (
              <label key={name}>
                {label}
                <Input
                  name={name}
                  required
                  maxLength={name === "so" || name === "jo" ? 80 : 200}
                />
              </label>
            ))}
            <label>
              Contract price (AED)
              <Input
                name="price"
                type="number"
                min="0"
                max="99999999999999.99"
                step="0.01"
                required
              />
            </label>
            <div className="grid gap-1.5">
              <label htmlFor="project-category">Category</label>
              <select id="project-category" name="category" required>
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 border-t bg-surface-subtle px-5 py-4 md:px-6 rounded-b-xl">
            <Button disabled={pending}>
              {pending ? "Saving…" : "Create project"}
            </Button>
            {state.error && (
              <p role="alert" className="text-sm text-danger">
                {state.error}
              </p>
            )}
            {state.success && (
              <p role="status" className="text-sm text-success">
                {state.success}
              </p>
            )}
          </div>
        </form>
      )}
      <section className="panel overflow-hidden">
        <div className="flex flex-wrap gap-3 p-4 border-b">
          <label className="relative flex-1 min-w-48">
            <span className="sr-only">Search projects</span>
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 muted"
            />
            <Input
              type="search"
              placeholder="Search SO, JO, project or client…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </label>
          <label className="w-full sm:w-auto">
            <span className="sr-only">Filter category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full sm:w-48"
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
        {rows.length > 0 && (
          <>
            <div
              className="hidden md:block overflow-x-auto"
              tabIndex={0}
              role="region"
              aria-label="Project register table"
            >
              <table className="w-full">
                <thead>
                  <tr>
                    {[
                      "SO No",
                      "JO No",
                      "Project name",
                      "Client",
                      "Contract price",
                      "Category",
                    ].map((c) => (
                      <th
                        key={c}
                        className={c === "Contract price" ? "text-right" : ""}
                      >
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((p) => (
                    <tr key={p.id}>
                      <td className="ref">{p.so_no}</td>
                      <td className="ref">{p.jo_no}</td>
                      <td className="font-medium">
                        <Link
                          href={`/projects/${p.id}`}
                          className="hover:text-primary hover:underline underline-offset-4"
                        >
                          {p.project_name}
                        </Link>
                      </td>
                      <td className="muted">{p.client}</td>
                      <td className="text-right data font-medium">
                        {currency(p.contract_price)}
                      </td>
                      <td>
                        <span className="badge">{p.category}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="md:hidden divide-y" aria-label="Projects">
              {rows.map((p) => (
                <li
                  key={p.id}
                  className="relative flex items-center gap-3 px-4 py-3.5 hover:bg-surface-subtle"
                >
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/projects/${p.id}`}
                      className="block truncate font-medium text-[14px] after:absolute after:inset-0"
                    >
                      {p.project_name}
                    </Link>
                    <p className="ref mt-0.5 truncate">
                      {p.so_no} · {p.jo_no}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2">
                      <span className="text-[13px] font-medium data">
                        {currency(p.contract_price)}
                      </span>
                      <span className="badge">{p.category}</span>
                    </div>
                    <p className="muted text-[13px] mt-1 truncate">
                      {p.client}
                    </p>
                  </div>
                  <ChevronRight
                    size={16}
                    className="muted shrink-0"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          </>
        )}
        {rows.length === 0 &&
          (projects.length ? (
            <EmptyState
              icon={SearchX}
              title="No matching projects"
              description="Try another search or category."
              action={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearch("");
                    setCategory("");
                  }}
                >
                  Clear filters
                </Button>
              }
            />
          ) : (
            <EmptyState
              icon={FolderPlus}
              title="Start your project register"
              description="Add your first project to track its references and contract value."
              action={
                !open && (
                  <Button onClick={() => setOpen(true)}>
                    <Plus size={15} aria-hidden="true" />
                    Add your first project
                  </Button>
                )
              }
            />
          ))}
        <div className="flex justify-between gap-3 border-t bg-surface-subtle px-4 py-3 text-xs muted">
          <span>
            {rows.length} of {projects.length} projects
          </span>
          <span>Values in AED</span>
        </div>
      </section>
    </>
  );
}
