"use client";
import { useActionState, useState } from "react";
import {
  saveSubstationTracker,
  saveBusShelterTracker,
} from "@/app/tracker-actions";
import type {
  SubstationTracker,
  BusShelterTracker,
} from "@/lib/tracker-types";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  DateFieldsGrid,
  DateProgress,
  FormMessages,
  RemarksField,
} from "./tracker-card";
export function SubstationItemForm({
  projectId,
  tracker,
}: {
  projectId: string;
  tracker: SubstationTracker;
}) {
  const [state, action, pending] = useActionState(saveSubstationTracker, {});
  const [values, setValues] = useState(tracker);
  return (
    <form action={action} className="panel">
      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="item" value={tracker.item} />
      <fieldset disabled={pending} className="relative">
        <legend className="float-left w-full px-5 pt-5 pr-36 text-[15px] font-semibold tracking-tight md:px-6">
          {tracker.item}
        </legend>
        <div className="absolute right-5 top-5 md:right-6">
          <DateProgress values={values} />
        </div>
        <div className="clear-both px-5 pt-4 pb-5 md:px-6">
          <DateFieldsGrid
            values={values}
            onChange={(name, value) =>
              setValues((previous) => ({ ...previous, [name]: value }))
            }
          />
          <RemarksField
            value={values.remarks}
            onChange={(remarks) =>
              setValues((previous) => ({ ...previous, remarks }))
            }
          />
        </div>
        <div className="flex flex-wrap items-center gap-4 border-t bg-surface-subtle px-5 py-3 md:px-6 rounded-b-xl">
          <Button size="sm">
            {pending ? "Saving…" : `Save ${tracker.item.toLowerCase()}`}
          </Button>
          <FormMessages state={state} />
        </div>
      </fieldset>
    </form>
  );
}
export function BusShelterForm({
  projectId,
  tracker,
}: {
  projectId: string;
  tracker: BusShelterTracker | null;
}) {
  const [state, action, pending] = useActionState(saveBusShelterTracker, {});
  const [totalInput, setTotalInput] = useState(String(tracker?.total ?? ""));
  const [installedInput, setInstalledInput] = useState(
    String(tracker?.installed ?? 0),
  );
  const total = tracker?.total ?? 0;
  const installed = tracker?.installed ?? 0;
  const progress = total ? Math.round((installed / total) * 100) : 0;
  return (
    <section className="panel max-w-3xl">
      <div className="px-5 pt-5 md:px-6 md:pt-6">
        <h2>Bus shelter installation</h2>
        <p className="muted text-[13px] mt-0.5">
          Update the total number of shelters and the number installed.
        </p>
      </div>
      <div className="px-5 py-5 md:px-6">
        {tracker ? (
          <>
            <div className="grid grid-cols-3 gap-3">
              {[
                ["Total", total],
                ["Installed", installed],
                ["Remaining", total - installed],
              ].map(([label, count]) => (
                <div
                  key={label}
                  className="rounded-lg border bg-surface-subtle px-4 py-3"
                >
                  <p className="text-xs font-medium muted">{label}</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">
                    {count}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-[13px] mt-5 mb-2">
              <span className="font-medium">Installation progress</span>
              <span className="muted tabular-nums">{progress}%</span>
            </div>
            <div
              role="progressbar"
              aria-label="Shelters installed"
              aria-valuenow={installed}
              aria-valuemin={0}
              aria-valuemax={total || 1}
              aria-valuetext={`${installed} of ${total} shelters installed`}
              className="bar h-2"
            >
              <div style={{ width: `${progress}%` }} />
            </div>
          </>
        ) : (
          <p className="muted rounded-lg border border-dashed px-4 py-6 text-center text-sm">
            No shelter counts recorded yet.
          </p>
        )}
      </div>
      <form action={action}>
        <input type="hidden" name="projectId" value={projectId} />
        <fieldset disabled={pending}>
          <legend className="sr-only">Shelter counts</legend>
          <div className="grid sm:grid-cols-2 gap-4 border-t px-5 py-5 md:px-6">
            <label>
              Total shelters
              <Input
                name="total"
                type="number"
                min="0"
                max="1000000"
                step="1"
                required
                value={totalInput}
                onChange={(event) => setTotalInput(event.target.value)}
              />
            </label>
            <label>
              Installed shelters
              <Input
                name="installed"
                type="number"
                min="0"
                max="1000000"
                step="1"
                required
                value={installedInput}
                onChange={(event) => setInstalledInput(event.target.value)}
              />
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-4 border-t bg-surface-subtle px-5 py-3 md:px-6 rounded-b-xl">
            <Button size="sm">
              {pending ? "Saving…" : "Save shelter counts"}
            </Button>
            <FormMessages state={state} />
          </div>
        </fieldset>
      </form>
    </section>
  );
}
