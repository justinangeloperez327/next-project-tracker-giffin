import { ThemeSelect } from "@/components/theme";
import { PageHeader } from "@/components/page-header";
import { categories } from "@/lib/project-types";
function SettingRow({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-3 px-5 py-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8 md:px-6">
      <div>
        <h3>{title}</h3>
        <p className="muted text-[13px] mt-0.5">{description}</p>
      </div>
      <div>{children}</div>
    </div>
  );
}
export default function Settings() {
  return (
    <div className="max-w-3xl">
      <PageHeader
        eyebrow="Workspace preferences"
        title="Settings"
        description="Adjust how the workspace looks and review shared defaults."
      />
      <section aria-labelledby="appearance-heading" className="mb-8">
        <h2 id="appearance-heading" className="mb-3">
          Appearance
        </h2>
        <div className="panel">
          <SettingRow
            title="Theme"
            description="Choose light or dark mode, or follow your device. Your preference is saved on this browser."
          >
            <ThemeSelect />
          </SettingRow>
        </div>
      </section>
      <section aria-labelledby="defaults-heading">
        <h2 id="defaults-heading" className="mb-3">
          Project defaults
        </h2>
        <div className="panel divide-y">
          <SettingRow
            title="Contract currency"
            description="All contract prices are recorded and shown in this currency."
          >
            <span className="badge badge-primary">AED</span>
          </SettingRow>
          <SettingRow
            title="Categories"
            description="Category values are shared across the register."
          >
            <div className="flex flex-wrap gap-1.5 md:justify-end">
              {categories.map((c) => (
                <span key={c} className="badge">
                  {c}
                </span>
              ))}
            </div>
          </SettingRow>
        </div>
      </section>
    </div>
  );
}
