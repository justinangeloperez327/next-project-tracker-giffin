import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { currency } from "@/lib/project-types";
import { substationItems, type SubstationTracker } from "@/lib/tracker-types";
import {
  SubstationItemForm,
  BusShelterForm,
} from "@/components/project-trackers";
import { AddDoorType, DoorTypeForm } from "@/components/door-types";
import { dateInputs } from "@/lib/tracker-dates";
import { z } from "zod";
import { ArrowLeft, ClipboardList, DoorOpen } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
export default async function ProjectTracker({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const project = await getDb().project.findFirst({
    where: { id, user_id: user.id },
  });
  if (!project) notFound();
  const substation =
    project.category === "Substation"
      ? (
          await getDb().substationTracker.findMany({
            where: { project_id: id },
          })
        ).map(dateInputs)
      : [];
  const doorTypes =
    project.category === "Substation"
      ? (
          await getDb().doorTypeTracker.findMany({
            where: { project_id: id },
            orderBy: [{ name: "asc" }, { id: "asc" }],
          })
        ).map(dateInputs)
      : [];
  const shelters =
    project.category === "Bus Shelters"
      ? await getDb().busShelterTracker.findUnique({
          where: { project_id: id },
          select: { total: true, installed: true },
        })
      : null;
  return (
    <>
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 rounded-md text-[13px] font-medium muted hover:text-primary"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        Back to projects
      </Link>
      <header className="mt-4 mb-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h1>{project.project_name}</h1>
          <span className="badge badge-primary">{project.category}</span>
        </div>
        <p className="muted text-sm mt-1.5">Project tracker</p>
        <dl className="panel mt-5 grid grid-cols-2 lg:grid-cols-4">
          {[
            ["SO No", project.so_no],
            ["JO No", project.jo_no],
            ["Client", project.client],
            ["Contract price", currency(project.contract_price.toFixed(2))],
          ].map(([label, value], index) => (
            <div
              key={label}
              className={`min-w-0 px-5 py-4 ${index % 2 ? "border-l" : ""} ${index > 1 ? "border-t lg:border-t-0" : ""} ${index === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="muted text-xs font-medium">{label}</dt>
              <dd className="mt-1 text-[14px] font-medium tabular-nums break-words">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </header>
      {project.category === "Substation" ? (
        <>
          <section aria-labelledby="doors-heading" className="mb-10">
            <div className="mb-4">
              <h2 id="doors-heading">Doors</h2>
              <p className="muted text-[13px] mt-0.5">
                Add the door types used on this project. Each type has its own
                dates and remarks.
              </p>
            </div>
            <AddDoorType projectId={id} />
            {doorTypes.length === 0 ? (
              <div className="panel mt-4 border-dashed shadow-none">
                <EmptyState
                  icon={DoorOpen}
                  title="No door types yet"
                  description="Add your first type above."
                  className="py-8"
                />
              </div>
            ) : (
              <div className="grid gap-4 mt-4">
                {doorTypes.map((tracker) => (
                  <DoorTypeForm
                    key={tracker.id}
                    projectId={id}
                    tracker={tracker}
                  />
                ))}
              </div>
            )}
          </section>
          <section aria-labelledby="items-heading">
            <div className="mb-4">
              <h2 id="items-heading">Substation tracker</h2>
              <p className="muted text-[13px] mt-0.5">
                Record each item’s dates and remarks. Leave dates blank until
                they are known.
              </p>
            </div>
            <div className="grid gap-4">
              {substationItems
                .filter((item) => item !== "Doors")
                .map((item) => (
                  <SubstationItemForm
                    key={item}
                    projectId={id}
                    tracker={
                      (substation.find((row) => row.item === item) as
                        SubstationTracker | undefined) ?? {
                        item,
                        site_measurement_date: null,
                        drawing_issued_date: null,
                        delivery_date: null,
                        installation_date: null,
                        remarks: "",
                      }
                    }
                  />
                ))}
            </div>
          </section>
        </>
      ) : project.category === "Bus Shelters" ? (
        <BusShelterForm projectId={id} tracker={shelters} />
      ) : (
        <section className="panel">
          <EmptyState
            icon={ClipboardList}
            title={`${project.category} tracker coming soon`}
            description="This category’s tracker will be added later. Your project details are saved in the register."
          />
        </section>
      )}
    </>
  );
}
