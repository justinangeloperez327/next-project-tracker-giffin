"use client";
import { useActionState } from "react";
import { updateProfile } from "@/app/actions";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { FormMessages } from "./tracker-card";
export function ProfileForm({ name, email }: { name: string; email: string }) {
  const [state, action, pending] = useActionState(updateProfile, {});
  return (
    <form action={action} className="panel">
      <div className="grid gap-5 px-5 py-5 md:px-6 md:py-6">
        <label>
          Full name
          <Input
            name="name"
            defaultValue={name}
            required
            minLength={2}
            maxLength={100}
          />
        </label>
        <div className="grid gap-1.5">
          <label htmlFor="profile-email">Email address</label>
          <Input id="profile-email" type="email" value={email} readOnly />
          <p className="muted text-xs">
            Your email is your account identifier.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-4 border-t bg-surface-subtle px-5 py-3 md:px-6 rounded-b-xl">
        <Button disabled={pending} size="sm">
          {pending ? "Saving…" : "Save profile"}
        </Button>
        <FormMessages state={state} />
      </div>
    </form>
  );
}
