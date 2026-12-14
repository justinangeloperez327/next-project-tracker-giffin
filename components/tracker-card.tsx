"use client";
import { CheckCircle2 } from "lucide-react";
import { dateFields } from "@/lib/tracker-types";
import { Input, Textarea } from "./ui/input";
type DateValues = Partial<
  Record<(typeof dateFields)[number][0], string | null>
>;
export function DateProgress({ values }: { values: DateValues }) {
  const set = dateFields.filter(([name]) => values[name]).length;
  const done = set === dateFields.length;
  return (
    <span className={`badge ${done ? "badge-success" : ""}`}>
      {done && <CheckCircle2 size={13} aria-hidden="true" />}
      {done ? "All dates set" : `${set} of ${dateFields.length} dates`}
    </span>
  );
}
export function DateFieldsGrid({
  values,
  onChange,
}: {
  values: DateValues;
  onChange: (name: string, value: string) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {dateFields.map(([name, label]) => (
        <label key={name}>
          {label}
          <Input
            name={name}
            type="date"
            min="1900-01-01"
            max="9999-12-31"
            value={values[name] ?? ""}
            onChange={(event) => onChange(name, event.target.value)}
          />
        </label>
      ))}
    </div>
  );
}
export function RemarksField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="mt-4">
      Remarks
      <Textarea
        name="remarks"
        maxLength={4000}
        rows={2}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
export function FormMessages({
  state,
}: {
  state: { error?: string; success?: string };
}) {
  return (
    <>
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
    </>
  );
}
