"use client";
import { useActionState, useState } from "react";
import { Plus } from "lucide-react";
import { addDoorType, updateDoorType } from "@/app/door-actions";
import type { DoorTypeTracker } from "@/lib/tracker-types";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  DateFieldsGrid,
  DateProgress,
  FormMessages,
  RemarksField,
} from "./tracker-card";
export function AddDoorType({ projectId }: { projectId: string }) {
  const [state, action, pending] = useActionState(addDoorType, {});
  const [name, setName] = useState("");
  return (
    <form action={action} className="panel p-4 md:px-5">
      <input type="hidden" name="projectId" value={projectId} />
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex-1 min-w-48">
          New door type
          <Input
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={120}
            placeholder="e.g. Single leaf steel door"
          />
        </label>
        <Button disabled={pending} variant="outline">
          <Plus size={15} aria-hidden="true" />
          {pending ? "Adding…" : "Add door type"}
        </Button>
      </div>
      {(state.error || state.success) && (
        <div className="mt-3">
          <FormMessages state={state} />
        </div>
      )}
    </form>
  );
}
export function DoorTypeForm({
  projectId,
  tracker,
}: {
  projectId: string;
  tracker: DoorTypeTracker;
}) {
  const [state, action, pending] = useActionState(updateDoorType, {});
  const [values, setValues] = useState(tracker);
  return (
    <form action={action} className="panel">
      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="id" value={tracker.id} />
      <fieldset disabled={pending} className="relative">
        <legend className="float-left w-full px-5 pt-5 pr-36 text-[15px] font-semibold tracking-tight md:px-6">
          {tracker.name}
        </legend>
        <div className="absolute right-5 top-5 md:right-6">
          <DateProgress values={values} />
        </div>
        <div className="clear-both px-5 pt-4 pb-5 md:px-6">
          <label className="mb-4 max-w-md">
            Door type name
            <Input
              name="name"
              required
              maxLength={120}
              value={values.name}
              onChange={(e) =>
                setValues((p) => ({ ...p, name: e.target.value }))
              }
            />
          </label>
          <DateFieldsGrid
            values={values}
            onChange={(name, value) =>
              setValues((p) => ({ ...p, [name]: value }))
            }
          />
          <RemarksField
            value={values.remarks}
            onChange={(remarks) => setValues((p) => ({ ...p, remarks }))}
          />
        </div>
        <div className="flex flex-wrap items-center gap-4 border-t bg-surface-subtle px-5 py-3 md:px-6 rounded-b-xl">
          <Button size="sm">{pending ? "Saving…" : "Save door type"}</Button>
          <FormMessages state={state} />
        </div>
      </fieldset>
    </form>
  );
}
