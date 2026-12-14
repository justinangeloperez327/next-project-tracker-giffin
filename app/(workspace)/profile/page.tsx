import { requireUser } from "@/lib/auth";
import { ProfileForm } from "@/components/profile-form";
import { PageHeader } from "@/components/page-header";
export default async function Profile() {
  const user = await requireUser();
  return (
    <div className="max-w-2xl">
      <PageHeader
        eyebrow="Your account"
        title="Profile"
        description="How your name appears across the workspace."
      />
      <ProfileForm name={user.name} email={user.email} />
    </div>
  );
}
